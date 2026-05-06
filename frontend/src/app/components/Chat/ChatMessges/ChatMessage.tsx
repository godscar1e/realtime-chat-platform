'use client'

import { Chat, IMessage } from '@/app/types/chat.types'

import { RiCheckDoubleFill, RiCheckLine } from 'react-icons/ri'
import Image from 'next/image'
import VoiceMessage from './VoiceMessage'
import { useModal } from '@/app/context/ModalContext'
import MessageReactions from './MessageReactions'

interface ChatMessageProps {
	currentChat: Chat | undefined
	isMine: boolean
	myLastReadAt: Date | null
	message: IMessage
	addReaction: (messageId: IMessage['id'], emoji: string) => void
}

export default function ChatMessage({
	currentChat,
	isMine,
	message,
	myLastReadAt,
	addReaction
}: ChatMessageProps) {
	const { openImageModal } = useModal()
	
	const isRead =
		isMine &&
		myLastReadAt &&
		new Date(message.createdAt) <= new Date(myLastReadAt)

	const hasImage = !!message.imageUrl

	const hasAudio = !!message.audioUrl

	return (
		<div className="relative pb-5 group">
			{/* message */}
			{hasAudio && (
				<VoiceMessage
					audioUrl={message.audioUrl!}
					isMine={isMine}
				/>
			)}
			<div className="flex gap-2 items-center">
				{!isMine && currentChat?.isGroup && (
					<Image
						src={message.user.avatarUrl}
						width={36}
						height={36}
						alt=""
						className={`rounded-full object-cover w-[36px] h-[36px] ${hasImage ? 'self-end' : ''}`}
					/>
				)}
				<div
					className={`max-w-full gap-1 rounded-xl text-sm ${
						message.text
							? isMine
								? 'bg-blue-500 text-white'
								: 'bg-black/20 backdrop-blur-xl'
							: ''
					} ${hasImage && !message.text ? 'bg-none' : ''}`}
				>
					<div className="relative">
						{message.imageUrl && (
							<Image
								src={message.imageUrl}
								alt="sent image"
								width={300}
								height={200}
								className={`max-w-[300px] max-h-[200px] ${!message.text ? 'rounded-xl' : 'rounded-b-none'}`}
								onClick={() =>
									openImageModal(message.imageUrl!)
								}
							/>
						)}
						<div
							className={`max-w-[250px] h-full  flex gap-2 justify-between p-2 ${message.text ? '' : 'absolute bottom-0 right-0'}`}
						>
							<p className="break-words break-all">
								{message.text}
							</p>

							<div className="flex gap-1 items-center h-[10px] self-end -mb-[3px]">
								{message.createdAt && (
									<span className=" text-[10px] font-medium text-gray-400 ml-2">
										{new Date(message.createdAt)
											.toLocaleTimeString()
											.slice(0, 5)}
									</span>
								)}
								{isMine && (
									<span className="flex justify-end">
										{isRead ? (
											<RiCheckDoubleFill />
										) : (
											<RiCheckLine />
										)}
									</span>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
			<MessageReactions
				message={message}
				isMine={isMine}
				addReaction={addReaction}
			/>
		</div>
	)
}
