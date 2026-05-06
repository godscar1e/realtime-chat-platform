import { IUser } from './auth.types'
import { Chat, IImage, IMessage, IVoiceMessage } from './chat.types'

export interface SocketContextType {
	chats: Chat[]
	messages: IMessage[]
	images: IImage[]
	voiceMessages: IVoiceMessage[]
	typingUsers: IUser[]
	contactedUsers: IUser[]
	createGroup: any
	loadContactedUsers: any
	sendMessage: (message: {
		text?: string
		imageUrl?: string
		type: 'TEXT' | 'IMAGE' | 'VOICE'
	}) => void
	addReaction: (messageId: IMessage['id'], emoji: string) => void
}
