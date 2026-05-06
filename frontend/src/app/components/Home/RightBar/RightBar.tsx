'use client'

import { useAuth } from '@/app/context/AuthContext'
import Image from 'next/image'
import SharedPhotos from './SharedPhotos'
import { Chat, IImage, IVoiceMessage } from '@/app/types/chat.types'
import SharedVoiceMessages from './SharedVoiceMessages'

export default function RightBar({
	isOpen,
	selectedChat,
	images,
	voiceMessages
}: {
	isOpen: boolean
	selectedChat: Chat | null
	images: IImage[]
	voiceMessages: IVoiceMessage[]
}) {
	const { currentUser } = useAuth()

	if (!selectedChat) {
		return (
			<div className="">
				<p>No chat selected</p>
			</div>
		)
	}

	const otherUser = selectedChat.members.find(
		m => m.user.id !== currentUser
	)?.user

	console.log('selectedChat?.isGroup', selectedChat?.isGroup)

	return (
		<div className={`${isOpen ? '' : ''}`}>
			<div className="flex flex-col justify-center items-center p-7 border-b border-white/10">
				<div className="relative">
					{!selectedChat?.isGroup ? (
						<>
							<Image
								src={otherUser?.avatarUrl || '/globe.svg'}
								alt={otherUser?.name || 'avatar'}
								width={70}
								height={70}
								className="rounded-full object-cover w-17.5 h-17.5"
							/>
							{otherUser?.isOnline && (
								<div className="absolute right-0.5 bottom-0.5 w-3 h-3 rounded-full bg-green"></div>
							)}
						</>
					) : (
						<div className="w-[70px] h-[70px] flex justify-center items-center bg-white/5 border border-white/10 shadow-[inset_0_1px_2px_rgba(255,255,255,0.15)] backdrop-blur-sm rounded-full">
							<h3 className="text-center text-2xl font-medium">
								{selectedChat.title
									?.trim()?.[0]
									?.toUpperCase() || '?'}
							</h3>
						</div>
					)}
				</div>

				<div className="flex flex-col justify-center items-center gap-0.5 mt-3">
					{selectedChat?.isGroup ? (
						<h3>{selectedChat.title || 'GroupChat'}</h3>
					) : (
						<div className="">
							<h3 className="font-light">
								{otherUser?.name || 'Unknown'}
							</h3>
							{otherUser?.isOnline ? (
								<p className="text-center text-[12px] text-gray-400">
									Active now
								</p>
							) : (
								<div className="">
									<p className="text-[12px] text-gray-400">
										{otherUser?.lastSeen
											? `Last seen ${new Date(otherUser.lastSeen).toLocaleTimeString().slice(0, 5)}`
											: ''}
									</p>
								</div>
							)}
						</div>
					)}
				</div>
			</div>
			<div className="p-7 flex flex-col gap-5">
				<SharedPhotos images={images} />
				<SharedVoiceMessages voiceMessages={voiceMessages} />
			</div>
		</div>
	)
}
