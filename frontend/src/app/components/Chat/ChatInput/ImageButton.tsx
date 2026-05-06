'use client'

import { useRef } from 'react'
import { LuImage } from 'react-icons/lu'

interface ImageButtonProps {
	isUploading: boolean
	onImageSelect: (file: File) => void
}

export function ImageButton({ isUploading, onImageSelect }: ImageButtonProps) {
	const fileInputRef = useRef<HTMLInputElement>(null)

	const triggerFileInput = () => {
		if (!isUploading) {
			fileInputRef.current?.click()
		}
	}

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (file) {
			onImageSelect(file)
		}
	}

	return (
		<>
			<button
				className="cursor-pointer hover:opacity-70 transition"
				onClick={triggerFileInput}
				disabled={isUploading}
			>
				<LuImage size={20} />
			</button>
			<input
				type="file"
				ref={fileInputRef}
				className="hidden"
				accept="image/*"
				onChange={handleChange}
			/>
		</>
	)
}
