'use client'

import { ChatProvider } from '@/app/context/ChatContext'

export function Providers({ children }: { children: React.ReactNode }) {
	return <ChatProvider>{children}</ChatProvider>
}
