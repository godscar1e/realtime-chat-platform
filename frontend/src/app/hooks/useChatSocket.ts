import { useEffect, useRef, useState } from 'react'
import { Socket } from 'socket.io-client'
import { useChat } from '../context/ChatContext'
import { getSocket } from '../services/socket'
import { Chat, IMessage, IImage, IVoiceMessage } from '../types/chat.types'
import { IUser } from '../types/auth.types'

export const useChatSocket = () => {
	const socketRef = useRef<Socket | null>(null)

	const [chats, setChats] = useState<Chat[]>([])
	const [messages, setMessages] = useState<IMessage[]>([])
	const [images, setImages] = useState<IImage[]>([])
	const [voiceMessages, setVoiceMessages] = useState<IVoiceMessage[]>([])
	const [contactedUsers, setContactedUsers] = useState<IUser[]>([])
	const [typingUsers, setTypingUsers] = useState<
		Record<number, { userId: number; name: string }[]>
	>({})

	const { selectedChat } = useChat()
	const selectedChatRef = useRef<Chat | null>(null)

	useEffect(() => {
		selectedChatRef.current = selectedChat
	}, [selectedChat])

	// =========================
	// SOCKET INIT
	// =========================
	useEffect(() => {
		if (socketRef.current) return

		const socket = getSocket()
		socketRef.current = socket

		socket.emit('loadChats')

		socket.on('loadChats', (loadedChats: Chat[]) => {
			setChats(loadedChats)
		})

		socket.on('loadMessages', ({ messages }: { messages: IMessage[] }) => {
			setMessages(messages)
		})

		socket.on('loadImages', ({ images }: { images: IImage[] }) => {
			setImages(images)
		})

		socket.on(
			'loadVoiceMessages',
			({ voiceMessages }: { voiceMessages: IVoiceMessage[] }) => {
				setVoiceMessages(voiceMessages)
			}
		)

		socket.on('loadContactedUsers', (users: IUser[]) => {
			setContactedUsers(users)
		})

		// =========================
		// TYPING
		// =========================
		socket.on('typing_start', ({ chatId, userId, name }) => {
			setTypingUsers(prev => {
				const list = prev[chatId] ?? []

				if (list.some(u => u.userId === userId)) return prev

				return {
					...prev,
					[chatId]: [...list, { userId, name }]
				}
			})
		})

		socket.on('typing_stop', ({ chatId, userId }) => {
			setTypingUsers(prev => {
				const current = prev[chatId] || []
				return {
					...prev,
					[chatId]: current.filter(u => u.userId !== userId)
				}
			})
		})

		// =========================
		// NEW MESSAGE (MAIN FIX)
		// =========================
		socket.on('new_message', (msg: IMessage) => {
			// 1. ВСЕГДА обновляем lastMessage
			setChats(prev =>
				prev.map(chat =>
					chat.id === msg.chatId
						? {
								...chat,
								lastMessage: msg
							}
						: chat
				)
			)

			// 2. только если открыт чат — добавляем в messages
			if (selectedChatRef.current?.id === msg.chatId) {
				setMessages(prev => [...prev, msg])

				socketRef.current?.emit('mark_seen', msg.chatId)
			}

			setTypingUsers(prev => ({
				...prev,
				[msg.chatId]: []
			}))

			// 3. images
			if (msg.imageUrl) {
				setImages(prev => [
					...prev,
					{
						id: msg.id,
						imageUrl: msg.imageUrl,
						createdAt: msg.createdAt
					}
				])
			}

			// 4. voice
			if (msg.audioUrl) {
				setVoiceMessages(prev => [
					...prev,
					{
						id: msg.id,
						audioUrl: msg.audioUrl,
						createdAt: msg.createdAt
					}
				])
			}
		})

		// =========================
		// ONLINE / OFFLINE
		// =========================
		socket.on('user:online', (userId: number) => {
			setChats(prev =>
				prev.map(chat => ({
					...chat,
					members: chat.members.map(m =>
						m.user.id === userId
							? {
									...m,
									user: { ...m.user, isOnline: true }
								}
							: m
					)
				}))
			)
		})

		socket.on('user:offline', ({ id, lastSeen }) => {
			setChats(prev =>
				prev.map(chat => ({
					...chat,
					members: chat.members.map(m =>
						m.user.id === id
							? {
									...m,
									user: {
										...m.user,
										isOnline: false,
										lastSeen: new Date(
											lastSeen
										).toISOString()
									}
								}
							: m
					)
				}))
			)
		})

		// =========================
		// CHAT CREATED
		// =========================
		socket.on('chat_created', (chat: Chat) => {
			setChats(prev => {
				if (prev.find(c => c.id === chat.id)) return prev
				return [chat, ...prev]
			})
		})

		// =========================
		// LAST READ
		// =========================
		socket.on('new_reaction', ({ messageId, emoji, userId }) => {
			setMessages(prev =>
				prev.map(msg =>
					msg.id === messageId
						? {
								...msg,
								reactions: [
									...(msg.reactions || []),
									{ emoji, userId }
								]
							}
						: msg
				)
			)
		})

		// 👉 REMOVE REACTION
		socket.on('remove_reaction', ({ messageId, emoji, userId }) => {
			setMessages(prev =>
				prev.map(msg =>
					msg.id === messageId
						? {
								...msg,
								reactions: (msg.reactions || []).filter(
									r =>
										!(
											r.emoji === emoji &&
											r.userId === userId
										)
								)
							}
						: msg
				)
			)
		})
		socket.on('mark_seen_ack', ({ chatId, userId, lastReadAt }) => {
			const parsed = new Date(lastReadAt)

			setChats(prev =>
				prev.map(chat =>
					chat.id === chatId
						? {
								...chat,
								members: chat.members.map(m =>
									m.user.id === userId
										? { ...m, lastReadAt: parsed }
										: m
								)
							}
						: chat
				)
			)
		})

		socket.connect()

		return () => {
			socket.disconnect()
		}
	}, [])

	// =========================
	// JOIN CHAT
	// =========================
	useEffect(() => {
		if (!socketRef.current || !selectedChat) return

		setMessages([])
		setImages([])

		socketRef.current.emit('join_chat', selectedChat.id)
		socketRef.current.emit('loadMessages', selectedChat.id)
		socketRef.current.emit('loadImages', selectedChat.id)
		socketRef.current.emit('loadVoiceMessages', selectedChat.id)
	}, [selectedChat])

	// =========================
	// MARK SEEN (FIXED)
	// =========================
	useEffect(() => {
		if (!selectedChat || !socketRef.current) return
		if (!messages.length) return

		socketRef.current.emit('mark_seen', selectedChat.id)
	}, [selectedChat, messages.length])

	// =========================
	// SEND MESSAGE
	// =========================
	const sendMessage = (payload: {
		text?: string
		imageUrl?: string
		audioUrl?: string
		type: 'TEXT' | 'IMAGE' | 'VOICE'
	}) => {
		if (!socketRef.current || !selectedChat) return

		socketRef.current.emit('send_message', {
			chatId: selectedChat.id,
			...payload
		})
	}
	const addReaction = (messageId: number, emoji: string) => {
		if (!socketRef.current) return

		socketRef.current.emit('add_reaction', {
			messageId,
			emoji
		})
	}
	
	// =========================
	// RETURN
	// =========================
	return {
		chats,
		messages,
		images,
		voiceMessages,
		contactedUsers,
		typingUsers,
		sendMessage,
		setMessages,
		addReaction
	}
}
