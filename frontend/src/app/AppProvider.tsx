'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Suspense } from 'react'
import { AuthProvider } from './context/AuthContext'
import { ModalProvider, useModal } from './context/ModalContext'

import { useState } from 'react'
import { ChatProvider } from './context/ChatContext'
import SocketProvider from './SocketProvider'

export default function AppProvider({
	children
}: {
	children: React.ReactNode
}) {
	const [queryClient] = useState(() => new QueryClient())

	return (
		<AuthProvider>
			<ChatProvider>
				<SocketProvider>
					<ModalProvider>
						<QueryClientProvider client={queryClient}>
							<Suspense fallback={null}>{children}</Suspense>
							<Overlay />
						</QueryClientProvider>
					</ModalProvider>
				</SocketProvider>
			</ChatProvider>
		</AuthProvider>
	)
}

function Overlay() {
	const { modalCount, modalContent, closeModal } = useModal()
	return modalCount > 0 ? (
		<div
			id="modal-root"
			className="fixed inset-0 flex items-center justify-center p-5"
		>
			<div
				className="absolute inset-0 bg-[rgba(0,0,0,0.5)] pointer-events-auto"
				onClick={closeModal}
			></div>
			<div className="relative max-w-[980px] w-full">
				{modalContent || <div className="">Default Modal Content</div>}
			</div>
		</div>
	) : null
}
