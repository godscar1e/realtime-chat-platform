import { useEffect, useRef, useState } from 'react'
import ChatMessage from './ChatMessage'
import { useSocket } from '@/app/SocketProvider'
import { Chat } from '@/app/types/chat.types'

export default function ChatMessages({
	currentChat,
	currentUser,
	myLastReadAt
}: {
	currentChat: Chat | undefined
	currentUser: number | null
	myLastReadAt: Date | null | undefined
}) {
	const chatContainerRef = useRef<HTMLDivElement>(null)
	const endRef = useRef<HTMLDivElement>(null)
	const [autoScroll, setAutoScroll] = useState(true)
	const { messages, addReaction } = useSocket()

	useEffect(() => {
		if (autoScroll && endRef.current) {
			endRef.current.scrollIntoView({ behavior: 'smooth' })
		}
	}, [messages, autoScroll])

	return (
		<div
			ref={chatContainerRef}
			className={`flex flex-col h-175 overflow-y-auto scrollbar-hidden px-8 pt-5 pb-15 `}
		>
			<div className="flex flex-col justify-end mt-auto">
				{messages.map(msg => {
					const isMine = msg.user.id === currentUser

					return (
						<div
							key={msg.id}
							className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
						>
							<div className=""></div>
							<ChatMessage
								currentChat={currentChat}
								isMine={isMine}
								myLastReadAt={myLastReadAt}
								message={msg}
								addReaction={addReaction}
							/>
						</div>
					)
				})}
			</div>
			<div ref={endRef} />
		</div>
	)
}
