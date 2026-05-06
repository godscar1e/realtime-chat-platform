import React from 'react'
import { useContext } from 'react'

import { Chat, ChatContextType } from '@/app/types/chat.types'

const ChatContext = React.createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: React.ReactNode }) {
	const [selectedChat, setSelectedChat] = React.useState<Chat | null>(null)

	return (
		<ChatContext.Provider
			value={{
				selectedChat,
				setSelectedChat
			}}
		>
			{children}
		</ChatContext.Provider>
	)
}

export function useChat() {
	const context = useContext(ChatContext)
	if (!context) {
		throw new Error('useChat must be used within a ChatProvider')
	}
	return context
}
