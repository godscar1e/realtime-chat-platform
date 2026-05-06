import React, { useContext } from 'react'
import { useChatSocket } from './hooks/useChatSocket'
import { SocketContextType } from './types/socket.types'

const SocketContext = React.createContext<SocketContextType | undefined>(
	undefined
)

export default function SocketProvider({
	children
}: {
	children: React.ReactNode
}) {
	const {
		chats,
		messages,
		images,
		voiceMessages,
		typingUsers,
		contactedUsers,
		createGroup,
		loadContactedUsers,
		sendMessage,
		addReaction
	} = useChatSocket()

	return (
		<SocketContext.Provider
			value={{
				chats,
				messages,
				images,
				voiceMessages,
				typingUsers,
				contactedUsers,
				createGroup,
				loadContactedUsers,
				sendMessage,
				addReaction
			}}
		>
			{children}
		</SocketContext.Provider>
	)
}

export const useSocket = () => {
	const ctx = useContext(SocketContext)
	if (!ctx) throw new Error('useSocket must be used within SocketProvider')
	return ctx
}
