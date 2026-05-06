'use client'

import { IImage } from '@/app/types/chat.types'
import Image from 'next/image'
import { useState } from 'react'
import { useModal } from '@/app/context/ModalContext'

import { LuChevronDown } from 'react-icons/lu'

export default function SharedPhotos({ images }: { images: IImage[] }) {
	const [sharedPhotosOpen, setSharedPhotosOpen] = useState(false)
	const { openImageModal } = useModal()

	return (
		<div className="">
			<div className="">
				<button
					onClick={() => setSharedPhotosOpen(!sharedPhotosOpen)}
					className={`w-full  font-light ${images.length === 0 ? 'pointer-events-none' : 'cursor-pointer'}`}
				>
					<div className="w-full flex items-center gap-2 justify-between">
						<p>Shared photos ({images.length})</p>
						{images.length !== 0 ? (
							<div
								className={`w-6 h-6 flex items-center justify-center rounded-xl bg-backgroundDark/1 backdrop-blur-xl transition  ease-in-out ${sharedPhotosOpen ? 'rotate-180' : ''}`}
							>
								<LuChevronDown size={18} />
							</div>
						) : (
							''
						)}
					</div>
				</button>
			</div>
			{sharedPhotosOpen && (
				<div className="mt-5 pb-5 grid grid-cols-3 grid-rows-[50px_auto] gap-2 overflow-y-auto scrollbar-hidden max-h-[320px]">
					{images.map(img => (
						<div
							key={img.id}
							className="w-full h-[50px] relative"
						>
							<Image
								src={img.imageUrl}
								alt={`shared photo ${img.id}`}
								fill
								onClick={() => openImageModal(img.imageUrl!)}
								className="object-fill rounded-lg"
							/>
						</div>
					))}
				</div>
			)}
		</div>
	)
}
