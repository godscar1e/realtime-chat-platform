'use client'

import { createContext, useState, ReactNode, useContext } from 'react'
import Image from 'next/image'

interface ModalContextType {
	modalCount: number
	openModal: (content: ReactNode) => void
	closeModal: () => void
	openImageModal: (url: string) => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

export function ModalProvider({ children }: { children: ReactNode }) {
	const [modalCount, setModalCount] = useState(0)
	const [modalContent, setModalContent] = useState<ReactNode | null>(null)

	const openModal = (content: ReactNode) => {
		setModalContent(content)
		setModalCount(prev => prev + 1)
	}

	const closeModal = () => {
		setModalCount(prev => {
			const next = Math.max(prev - 1, 0)
			if (next === 0) setModalContent(null)
			return next
		})
	}

	// 💥 готовая модалка под изображение
	const openImageModal = (url: string) => {
		openModal(
			<div className="relative flex items-center justify-center">
				<Image
					src={url}
					alt="Full Size"
					width={800}
					height={600}
					className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg"
				/>
			</div>
		)
	}

	return (
		<ModalContext.Provider
			value={{ modalCount, openModal, closeModal, openImageModal }}
		>
			{children}

			{/* 🔥 сам рендер модалки */}
			{modalCount > 0 && modalContent && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur"
					onClick={closeModal}
				>
					{modalContent}
				</div>
			)}
		</ModalContext.Provider>
	)
}

export const useModal = () => {
	const context = useContext(ModalContext)
	if (!context) throw new Error('useModal must be used within ModalProvider')
	return context
}
