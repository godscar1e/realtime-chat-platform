import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import AppProvider from './AppProvider'
import Image from 'next/image'

const plusJakartaSans = Plus_Jakarta_Sans({
	variable: '--font-plus-jakarta-sans',
	subsets: ['latin']
})

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			lang="en"
			className={`${plusJakartaSans.className} h-full antialiased`}
		>
			<body className="relative min-h-full flex flex-col">
				<AppProvider>
					<div className="absolute inset-0 -z-10">
						<Image
							src="/background-image.jpg"
							alt="background"
							fill
							sizes="(max-width: 1920px) 100vw, (max-width: 1200px) 50vw, 33vw"
							style={{ objectFit: 'cover' }}
							priority
						/>
					</div>
					<div className="wrapper px-5 py-5 max-w-[1280px] w-full h-auto m-auto">
						{children}
					</div>
				</AppProvider>
			</body>
		</html>
	)
}
