import { IUser } from './auth.types'

export interface Chat {
	id: number
	title: string
	members: IMember[]
	user: IUser
	isGroup: boolean
	messages: IMessage[]
	lastMessageSeen: Date
	lastMessage: any
}

export interface ChatContextType {
	selectedChat: Chat | null
	setSelectedChat: (chat: Chat) => void
}

export interface IMember {
	id: number
	userId: number
	chatId: number
	user: IUser
	lastReadAt: Date
}

export interface IMessage {
	id: number
	chatId: number
	text: string
	user: IUser
	type: 'TEXT' | 'IMAGE' | 'VOICE'
	imageUrl?: string
	audioUrl?: string
	reactions: SocketReaction[]
	seenBy: MessageSeen[]
	createdAt: string
}

export interface IImage {
	id: number
	imageUrl: string
	createdAt: string
}

export interface IVoiceMessage {
	id: number
	audioUrl: string
	createdAt: string
}

type SocketReaction = {
	emoji: string
	userId: number
}

export interface MessageSeen {
	id: number
	messageId: number
	userId: number
	message: IMessage[]
}

export interface Reactions {
	id: number
	emoji: string
	messageId: number
	userId: number
}
