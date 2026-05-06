'use client'

import { useMe } from '@/app/hooks/useMe'
import { userService } from '@/app/services/user/user.service'
import { useQueryClient } from '@tanstack/react-query'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import Chats from './Chats/Chats'
import ChatsSearch from './Search'
import ChatsOptionsModal from './ChatsOptionsModal'

import { LuEllipsis, LuCirclePlus } from 'react-icons/lu'
import { Chat } from '@/app/types/chat.types'

export default function LeftBar() {
	const { data } = useMe()

	const queryClient = useQueryClient()

	const [isUploading, setIsUploading] = useState(false)
	const [isOpenOptions, setIsOpenOptions] = useState(false)
	const [isAtBottom, setIsAtBottom] = useState(false)

	const [filteredChats, setFilteredChats] = useState<Chat[]>([])

	const fileInputRef = useRef<HTMLInputElement>(null)
	const scrollRef = useRef<HTMLDivElement>(null)

	const handleAvatarUpload = async (e: any) => {
		const file = e.target.files?.[0]

		if (!file) return

		try {
			setIsUploading(true)

			await userService.uploadAvatar(file)

			queryClient.invalidateQueries({
				queryKey: ['profile']
			})
		} catch (error) {
			console.error('Failed to upload avatar:', error)
		} finally {
			setIsUploading(false)
		}
	}

	const triggerFileInput = () => {
		if (!isUploading) {
			fileInputRef.current?.click()
		}
	}

	const handleScroll = () => {
		const el = scrollRef.current

		if (!el) return

		const isBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 5

		setIsAtBottom(isBottom)
	}

	useEffect(() => {
		handleScroll()
	}, [])

	return (
		<div className="relative w-full min-w-[263px] h-full">
			<div className="px-5 py-7">
				<div className="w-full flex justify-between gap-3 items-center">
					<div className="flex items-center gap-3">
						<div
							className="relative flex items-center cursor-pointer"
							onClick={triggerFileInput}
						>
							<Image
								src={data?.user?.avatarUrl || '/globe.svg'}
								alt="avatar"
								width={45}
								height={45}
								className="rounded-full object-cover w-[45px] h-[45px]"
							/>

							{isUploading && (
								<div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full">
									<div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
								</div>
							)}

							<input
								type="file"
								ref={fileInputRef}
								className="hidden"
								accept="image/*"
								onChange={handleAvatarUpload}
							/>
						</div>

						<h3 className="text-2xl font-bold">
							{data?.user.name}
						</h3>
					</div>

					<div className="flex gap-2">
						<button
							className="w-5 h-5 flex items-center justify-center rounded-xl bg-backgroundDark/1 backdrop-blur-xl cursor-pointer"
							onClick={() => setIsOpenOptions(!isOpenOptions)}
						>
							<LuEllipsis size={18} />
						</button>

						<button
							className="w-5 h-5 flex items-center justify-center rounded-xl bg-backgroundDark/1 backdrop-blur-xl cursor-pointer"
							onClick={() => setIsOpenOptions(!isOpenOptions)}
						>
							<LuCirclePlus size={18} />
						</button>
					</div>
				</div>

				<ChatsSearch setFilteredChats={setFilteredChats} />
			</div>

			<div
				ref={scrollRef}
				onScroll={handleScroll}
				className={`flex flex-col overflow-y-auto overflow-hidden scrollbar-hidden max-h-[564px]
				${!isAtBottom ? 'rounded-bl-2xl' : ''}
				${isOpenOptions ? 'blur-[4px]' : ''}`}
			>
				<div className="absolute w-full h-px bg-white/10 left-0"></div>

				<Chats filteredChats={filteredChats} />
			</div>
			<div className="">{isOpenOptions && <ChatsOptionsModal />}</div>
		</div>
	)
}
