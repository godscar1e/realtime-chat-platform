'use client'

import { useChat } from '@/app/context/ChatContext'
import Chat from '../Chat/Chat'
import LeftBar from '../LeftBar/LeftBar'
import RightBar from './RightBar/RightBar'
import { useSocket } from '@/app/SocketProvider'
import { useState } from 'react'

export default function HomeContent() {
	const { selectedChat } = useChat()
	const [isOpen, setIsOpen] = useState(false)
	const { images, voiceMessages } = useSocket()

	return (
		<div className="relative max-w-360 h-full m-auto">
			<div
				className={`grid h-full ${isOpen && selectedChat ? 'grid-cols-[23%_1fr_23%]' : 'grid-cols-[1fr] place-items-center'} ${!isOpen && selectedChat ? 'grid-cols-[23%_1fr]' : ''}`}
			>
				<div
					className={`relative max-w-[600px] w-full h-full bg-backgroundDark/40 rounded-l-[15px] backdrop-blur-2xl border-r border-white/10 ${isOpen || selectedChat ? '' : 'rounded-r-[15px]'}`}
				>
					<LeftBar />
				</div>

				{selectedChat && (
					<div
						className={`relative flex-1 flex flex-col w-full min-h-0 h-full gap-3 bg-backgroundDark/20 backdrop-blur-2xl ${isOpen ? '' : 'rounded-r-[15px]'} `}
					>
						<Chat
							isOpen={isOpen}
							setIsOpen={setIsOpen}
						/>
					</div>
				)}
				{isOpen && (
					<div className="h-full bg-backgroundDark/40 backdrop-blur-2xl rounded-r-[15px] border-l border-white/10">
						{selectedChat && (
							<RightBar
								isOpen={isOpen}
								selectedChat={selectedChat}
								images={images}
								voiceMessages={voiceMessages}
							/>
						)}
					</div>
				)}
			</div>
		</div>
	)
}
