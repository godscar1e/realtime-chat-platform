'use client'

import { useChat } from '@/app/context/ChatContext'
import { getSocket } from '@/app/services/socket'
import { useRef } from 'react'

interface MessageInputProps {
	value: string
	setMessage: any
	onChange: (value: string) => void
	onSend: () => void
}

export function MessageInput({
	value,
	setMessage,
	onChange,
	onSend
}: MessageInputProps) {
	const typingTimeout = useRef<NodeJS.Timeout | null>(null)
	const socket = getSocket()
	const { selectedChat } = useChat()

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter' && value.trim()) {
			onSend()
		}
	}

	return (
		<input
			value={value}
			type="text"
			placeholder="Message"
			className="w-full h-10 rounded-xl bg-backgroundDark/40 backdrop-blur-2xl px-4 outline-none"
			onChange={e => {
				setMessage(e.target.value)

				socket.emit('typing_start', selectedChat?.id)

				if (typingTimeout.current) {
					clearTimeout(typingTimeout.current)
				}

				typingTimeout.current = setTimeout(() => {
					socket.emit('typing_stop', selectedChat?.id)
				}, 1000)
			}}
			onKeyDown={handleKeyDown}
		/>
	)
}
