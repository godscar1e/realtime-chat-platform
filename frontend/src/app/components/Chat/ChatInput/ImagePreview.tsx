import { chatService } from '@/app/services/chat/chat.service'
import { useSocket } from '@/app/SocketProvider'
import Image from 'next/image'

interface ImagePreviewProps {
	preview: {
		file: File
		url: string
	}
	caption: string
	setCaption: (caption: string) => void
	closePreview: () => void
}

export default function ImagePreview({
	preview,
	caption,
	setCaption,
	closePreview
}: ImagePreviewProps) {
	const { sendMessage } = useSocket()
	return (
		<div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center">
			<div className="bg-black p-4 rounded-xl w-[420px] flex flex-col gap-3">
				<Image
					src={preview.url}
					width={500}
					height={500}
					alt="preview"
					className="rounded-xl max-h-[300px] object-contain"
				/>

				<input
					value={caption}
					onChange={e => setCaption(e.target.value)}
					placeholder="Добавить подпись..."
					className="bg-white/10 px-3 py-2 rounded-lg outline-none"
				/>

				<div className="flex justify-between">
					<button
						onClick={closePreview}
						className="text-red-400"
					>
						Отмена
					</button>

					<button
						onClick={async () => {
							const file = preview.file

							const imageUrl = await chatService.uploadImage(file)

							sendMessage({
								text: caption,
								imageUrl,
								type: 'IMAGE'
							})

							closePreview()
						}}
						className="text-green-400"
					>
						Отправить
					</button>
				</div>
			</div>
		</div>
	)
}
