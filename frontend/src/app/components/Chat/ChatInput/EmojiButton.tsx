'use client'

import EmojiPicker from 'emoji-picker-react'
import { useEffect, useRef } from 'react'

interface EmojiButtonProps {
	isOpen: boolean
	onToggle: () => void
	onEmojiSelect: (emoji: string) => void
}

export function EmojiButton({
	isOpen,
	onToggle,
	onEmojiSelect
}: EmojiButtonProps) {
	const pickerRef = useRef<HTMLDivElement>(null)

	// Закрытие при клике вне
	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (
				pickerRef.current &&
				!pickerRef.current.contains(e.target as Node)
			) {
				if (!isOpen) return
				onToggle()
			}
		}

		document.addEventListener('mousedown', handleClickOutside)
		return () =>
			document.removeEventListener('mousedown', handleClickOutside)
	}, [isOpen, onToggle])

	return (
		<div className="absolute bottom-1.5 right-3">
			<button
				onClick={onToggle}
				className="text-xl hover:scale-110 transition"
			>
				😊
			</button>

			{isOpen && (
				<div
					ref={pickerRef}
					className="absolute bottom-16 right-5 shadow-2xl rounded-2xl overflow-hidden z-20"
				>
					<EmojiPicker
						theme="dark"
						onEmojiClick={emoji => {
							onEmojiSelect(emoji.emoji)
							onToggle()
						}}
					/>
				</div>
			)}
		</div>
	)
}
