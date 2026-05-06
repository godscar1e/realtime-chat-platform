'use client'

import { useAuth } from '@/app/context/AuthContext'
import { useEffect, useState } from 'react'
import ChatInput from './ChatInput/ChatInput'
import { DragOverlay } from './ChatInput/DragOverlay'
import ImagePreview from './ChatInput/ImagePreview'
import ChatMessages from './ChatMessges/ChatMessages'
import { useSocket } from '@/app/SocketProvider'
import { useChat } from '@/app/context/ChatContext'
import ChatHeader from './ChatHeader'

export default function Chat({
	setIsOpen,
	isOpen
}: {
	isOpen: boolean
	setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
	const { currentUser } = useAuth()
	const { selectedChat } = useChat()
	const { chats, typingUsers } = useSocket()

	const [isDragging, setIsDragging] = useState(false)
	const [preview, setPreview] = useState<{
		file: File
		url: string
	} | null>(null)

	const [caption, setCaption] = useState('')

	const openPreview = (file: File) => {
		setPreview({
			file,
			url: URL.createObjectURL(file)
		})
	}

	const closePreview = () => {
		if (preview?.url) URL.revokeObjectURL(preview.url)
		setPreview(null)
		setCaption('')
	}

	useEffect(() => {
		const handleDragOver = (e: DragEvent) => {
			e.preventDefault()
			setIsDragging(true)
		}

		const handleDragLeave = (e: DragEvent) => {
			e.preventDefault()
			setIsDragging(false)
		}

		const handleDrop = (e: DragEvent) => {
			e.preventDefault()
			setIsDragging(false)
			const file = e.dataTransfer?.files?.[0]
			if (file?.type.startsWith('image/') && selectedChat) {
				openPreview(file)
			}
		}

		window.addEventListener('dragover', handleDragOver)
		window.addEventListener('dragleave', handleDragLeave)
		window.addEventListener('drop', handleDrop)

		return () => {
			window.removeEventListener('dragover', handleDragOver)
			window.removeEventListener('dragleave', handleDragLeave)
			window.removeEventListener('drop', handleDrop)
		}
	}, [selectedChat])

	if (!selectedChat) {
		return (
			<div className="flex-1 flex items-center justify-center text-gray-400">
				<p>Выберите чат для отправки сообщений</p>
			</div>
		)
	}

	const currentChat = chats.find(c => c.id === selectedChat.id)

	const otherUser = currentChat?.members.find(
		m => m.user.id !== currentUser
	)?.user

	const otherUserLastReadAt = currentChat?.members.find(
		m => m.user.id !== currentUser
	)?.lastReadAt

	return (
		<div className="">
			<div className="relative">
				<ChatHeader
					isOpen={isOpen}
					setIsOpen={setIsOpen}
					otherUser={otherUser}
					typingUsers={typingUsers}
					currentChat={currentChat}
				/>
			</div>
			{preview && (
				<ImagePreview
					preview={preview}
					caption={caption}
					setCaption={setCaption}
					closePreview={closePreview}
				/>
			)}
			<DragOverlay isDragging={isDragging} />
			<ChatMessages
				currentChat={currentChat}
				currentUser={currentUser}
				myLastReadAt={otherUserLastReadAt}
			/>

			<ChatInput openPreview={openPreview} />
		</div>
	)
}
