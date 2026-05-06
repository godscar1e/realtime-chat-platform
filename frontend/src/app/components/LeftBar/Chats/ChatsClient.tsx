'use client'

import { useAuth } from '@/app/context/AuthContext'
import { Chat } from '@/app/types/chat.types'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { useChat } from '../../../context/ChatContext'
import { useSocket } from '@/app/SocketProvider'

export default function ChatsClient({
	filteredChats
}: {
	filteredChats: Chat[]
}) {
	const { selectedChat, setSelectedChat } = useChat()
	const selectedChatRef = useRef<Chat | null>(selectedChat)
	const { currentUser } = useAuth()

	const { chats, typingUsers } = useSocket()

	useEffect(() => {
		selectedChatRef.current = selectedChat
	}, [selectedChat])
	if (!chats) return null

	// const chatsToRender = filteredChats.length ? filteredChats : chats
	const chatsToRender = chats

	if (!chatsToRender?.length) {
		return <div className="p-5 text-gray-400">No chats found</div>
	}

	return (
		<div className="">
			{chatsToRender.map(chat => {
				const myId = currentUser

				// безопасно выбираем другого пользователя
				const otherMember =
					chat.members?.find(m => m.user.id !== myId) ||
					chat.members?.[0]

				const otherUser = otherMember?.user

				// безопасно берём последнее сообщение
				const myMember = chat.members.find(m => m.user.id === myId)

				const lastReadAt = myMember?.lastReadAt

				const lastMessage = chat.lastMessage

				const isMyLastMessage = lastMessage?.user.id === myId

				const isLastAudioMessage = lastMessage?.type === 'VOICE'

				const isLastImageMessage = lastMessage?.type === 'IMAGE'

				const isGroupChat = chat.isGroup === true

				const typing = typingUsers[chat.id] || []

				const showDot =
					lastMessage &&
					lastMessage.user.id !== myId &&
					(!lastReadAt ||
						new Date(lastMessage.createdAt) > new Date(lastReadAt))

				return (
					<div
						key={chat.id}
						onClick={() => setSelectedChat(chat)}
						className={`px-5 py-[18px] not-last:border-b border-white/10 cursor-pointer transition-colors ${
							selectedChat?.id === chat.id
								? 'bg-black/1 backdrop-blur-2xl'
								: ''
						}`}
					>
						<div className="flex items-center gap-3">
							<div className="relative">
								{!isGroupChat ? (
									<>
										<Image
											src={
												otherUser?.avatarUrl ||
												'/globe.svg'
											}
											alt={otherUser?.name || 'avatar'}
											width={45}
											height={45}
											className="rounded-full object-cover w-[45px] h-[45px]"
										/>
										{otherUser?.isOnline && (
											<div className="absolute right-0.5 bottom-0.5 w-2 h-2 rounded-full bg-green"></div>
										)}
									</>
								) : (
									<div className="w-[45px] h-[45px] flex justify-center items-center bg-white/5 border border-white/10 shadow-[inset_0_1px_2px_rgba(255,255,255,0.15)] backdrop-blur-sm rounded-full font-medium">
										<h3 className="text-center">
											{chat.title
												?.trim()?.[0]
												?.toUpperCase() || '?'}
										</h3>
									</div>
								)}
							</div>
							<div className="flex flex-col">
								{isGroupChat ? (
									<h3>{chat.title || 'GroupChat'}</h3>
								) : (
									<h3>{otherUser?.name || 'Unknown'}</h3>
								)}
								<div className="flex items-center gap-3">
									<div className="text-sm text-gray-400">
										{typing.length > 0 ? (
											<p className="flex gap-1">
												{typing
													.map(u => u.name)
													.join(', ')}{' '}
												<span className="italic">
													typing...
												</span>
											</p>
										) : (
											<div className="max-w-[160px] truncate">
												{lastMessage
													? isLastAudioMessage
														? 'Voice message'
														: isLastImageMessage
															? 'Image'
															: isMyLastMessage
																? `You: ${lastMessage.text}`
																: lastMessage.text
													: ''}
											</div>
										)}
									</div>

									{showDot && (
										<div className="w-[5px] h-[5px] bg-blue-500 rounded-full" />
									)}
								</div>
							</div>
						</div>
					</div>
				)
			})}
		</div>
	)
}
