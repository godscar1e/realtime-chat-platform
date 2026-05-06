import { IUser } from '@/app/types/auth.types'
import { Chat } from '@/app/types/chat.types'

import Image from 'next/image'

import { RiInformation2Fill } from 'react-icons/ri'

interface ChatHeaderProps {
	isOpen: boolean
	setIsOpen: any
	typingUsers: IUser[]
	otherUser: IUser | undefined
	currentChat: Chat | undefined
}

export default function ChatHeader({
	isOpen,
	setIsOpen,
	typingUsers,
	otherUser,
	currentChat
}: ChatHeaderProps) {
	const typing = typingUsers[currentChat.id] || []

	return (
		<div
			className={`fixed w-full h-[90px] z-10 bg-backgroundDark/10 backdrop-blur-2xl border-b border-white/10 ${isOpen ? 'rounded-none' : 'rounded-tr-[15px]'}`}
		>
			<div className="w-full flex justify-between items-center px-9 py-6">
				<div className="flex gap-4">
					<div className="relative">
						{!currentChat?.isGroup ? (
							<>
								<Image
									src={otherUser?.avatarUrl || '/globe.svg'}
									alt={otherUser?.name || 'avatar'}
									width={45}
									height={45}
									className="rounded-full object-cover w-[45px] h-[45px]"
								/>
								{otherUser?.isOnline && (
									<div className="absolute right-0.5 bottom-[3px] w-2.5 h-2.5 rounded-full bg-green"></div>
								)}
							</>
						) : (
							<div className="w-[45px] h-[45px] flex justify-center items-center bg-white/5 border border-white/10 shadow-[inset_0_1px_2px_rgba(255,255,255,0.15)] backdrop-blur-sm rounded-full font-medium">
								<h3 className="text-center">
									{currentChat.title
										?.trim()?.[0]
										?.toUpperCase() || '?'}
								</h3>
							</div>
						)}
					</div>
					<div className="flex flex-col ">
						{currentChat?.isGroup ? (
							<div className="">
								<h3>{currentChat.title || 'GroupChat'}</h3>
								{typing.length > 0 && (
									<div className="text-[12px] text-gray-400 ">
										{typing.map(u => u.name).join(', ')}
										{'  '}
										<span className="ml-1 italic">
											typing...
										</span>
									</div>
								)}
							</div>
						) : (
							<div className="">
								<h3 className="text-lg">
									{otherUser?.name || 'Unknown'}
								</h3>
								{otherUser?.isOnline ? (
									<div className="">
										{typingUsers.length > 0 ? (
											<div className="text-[12px] text-gray-400 italic">
												typing...
											</div>
										) : (
											<p className="text-[12px] text-gray-400">
												Active now
											</p>
										)}
									</div>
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

				<button
					onClick={() => setIsOpen(!isOpen)}
					className="cursor-pointer"
				>
					<RiInformation2Fill
						size={25}
						color="#3b6ef1"
					/>
				</button>
			</div>
		</div>
	)
}
