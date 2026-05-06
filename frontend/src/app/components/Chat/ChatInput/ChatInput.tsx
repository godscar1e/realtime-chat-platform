'use client'

import { useRef, useState } from 'react'
import { EmojiButton } from './EmojiButton'
import { ImageButton } from './ImageButton'
import { MessageInput } from './MessageInput'
import VoiceInput from './VoiceInput'
import { useSocket } from '@/app/SocketProvider'

interface ChatInputProps {
	openPreview: (file: File) => void
}

export default function ChatInput({ openPreview }: ChatInputProps) {
	const [message, setMessage] = useState('')
	const [isUploading, setIsUploading] = useState(false)
	const [isEmojiOpen, setIsEmojiOpen] = useState(false)
	const { sendMessage } = useSocket()

	const handleImageUpload = async (file: File) => {
		try {
			setIsUploading(true)
			// Просто открываем превью - отправка будет из ImagePreview компонента
			openPreview(file)
		} catch (error) {
			console.error('Failed to upload image:', error)
			alert('Ошибка при загрузке изображения')
		} finally {
			setIsUploading(false)
		}
	}

	const handleSendVoiceMessage = (payload: {
		audioUrl?: string
		type: 'VOICE'
	}) => {
		if (!payload.audioUrl) return

		sendMessage({
			type: 'VOICE',
			audioUrl: payload.audioUrl
		})
	}
	const handleSendMessage = () => {
		if (message.trim()) {
			sendMessage({ text: message, type: 'TEXT' })
			setMessage('')
		}
	}

	const handleEmojiSelect = (emoji: string) => {
		setMessage(prev => prev + emoji)
	}

	return (
		<div className="absolute bottom-5 w-full px-8 flex gap-3 items-center rounded-t-lg">
			<ImageButton
				isUploading={isUploading}
				onImageSelect={handleImageUpload}
			/>
			<VoiceInput onSend={handleSendVoiceMessage} />

			<div className="relative flex-1">
				<MessageInput
					value={message}
					setMessage={setMessage}
					onChange={setMessage}
					onSend={handleSendMessage}
				/>

				<EmojiButton
					isOpen={isEmojiOpen}
					onToggle={() => setIsEmojiOpen(prev => !prev)}
					onEmojiSelect={handleEmojiSelect}
				/>
			</div>
		</div>
	)
}
