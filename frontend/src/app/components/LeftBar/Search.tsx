'use client'

import { useEffect, useState } from 'react'
import { RxMagnifyingGlass } from 'react-icons/rx'
import { useSocket } from '@/app/SocketProvider'
import { useAuth } from '@/app/context/AuthContext'
import { Chat } from '@/app/types/chat.types'

export default function ChatsSearch({
	setFilteredChats
}: {
	setFilteredChats: React.Dispatch<React.SetStateAction<Chat[]>>
}) {
	const [searchQuery, setSearchQuery] = useState('')
	const { chats } = useSocket()
	const { currentUser } = useAuth()

	useEffect(() => {
		const query = searchQuery.toLowerCase().trim()

		// если строка пустая — показываем все чаты
		if (!query) {
			setFilteredChats(chats)
			return
		}

		const filtered = chats.filter(chat => {
			// GROUP CHAT
			if (chat.isGroup) {
				return chat.title?.toLowerCase().includes(query)
			}

			// PRIVATE CHAT
			const otherMember = chat.members.find(
				member => member.user.id !== currentUser
			)

			return otherMember?.user.name?.toLowerCase().includes(query)
		})

		setFilteredChats(filtered)
	}, [searchQuery, chats, currentUser, setFilteredChats])

	return (
		<div>
			<div className="relative flex items-center h-[36px] mt-4 rounded-[10px] bg-black/1 backdrop-blur-xl">
				<RxMagnifyingGlass
					color="grey"
					size={20}
					className="absolute left-4"
				/>

				<input
					type="text"
					value={searchQuery}
					onChange={e => setSearchQuery(e.target.value)}
					autoComplete="off"
					className="w-full px-[50px] py-3 text-base font-light outline-none placeholder:text-placeholder"
					placeholder="Search"
				/>
			</div>
		</div>
	)
}
