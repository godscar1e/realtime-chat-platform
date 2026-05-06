import { Chat } from '@/app/types/chat.types'
import ChatsClient from './ChatsClient'

export default function Chats({ filteredChats }: { filteredChats: Chat[] }) {
	return <ChatsClient filteredChats={filteredChats} />
}
