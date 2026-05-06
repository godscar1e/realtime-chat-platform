import Image from 'next/image'

export default function ImageMessagePreview(imageUrl: string, isOpen: boolean) {
	return (
		<div className="">
			{isOpen && (
				<div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center">
					<div className="bg-black p-4 rounded-xl w-[420px] flex flex-col gap-3">
						<Image
							src={imageUrl}
							width={500}
							height={500}
							alt="preview"
							className="rounded-xl max-h-[300px] object-contain"
						/>
					</div>
				</div>
			)}
		</div>
	)
}
