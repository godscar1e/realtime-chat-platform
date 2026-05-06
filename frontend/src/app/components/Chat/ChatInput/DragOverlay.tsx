'use client'

interface DragOverlayProps {
	isDragging: boolean
}

export function DragOverlay({ isDragging }: DragOverlayProps) {
	if (!isDragging) return null

	return (
		<div className="absolute inset-0 bg-black/50 z-10 flex items-center justify-center text-white text-lg font-semibold rounded-lg">
			Отпустите файл, чтобы отправить
		</div>
	)
}
