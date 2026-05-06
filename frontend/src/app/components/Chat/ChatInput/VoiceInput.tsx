import { useState } from 'react'
import { useVoiceRecorder } from '@/app/hooks/useVoiceRecorder'
import { chatService } from '@/app/services/chat/chat.service'
import { LuMic } from 'react-icons/lu'

export default function VoiceInput({
	onSend
}: {
	onSend: (payload: {
		text?: string
		imageUrl?: string
		audioUrl?: string
		type: 'TEXT' | 'IMAGE' | 'VOICE'
	}) => void
}) {
	const { startRecording, stopRecording } = useVoiceRecorder()

	const [isRecording, setIsRecording] = useState(false)

	const handleClick = async () => {
		if (!isRecording) {
			startRecording()
			setIsRecording(true)
			return
		}

		// stop recording
		const blob = await stopRecording()
		setIsRecording(false)

		const file = new File([blob], 'voice.webm', {
			type: 'audio/webm'
		})

		const url = await chatService.uploadVoice(file)

		onSend({
			type: 'VOICE',
			audioUrl: url
		})
	}

	return (
		<div className="flex items-center gap-2">
			<button
				onClick={handleClick}
				className={`cursor-pointer relative p-2 rounded-full transition ${
					isRecording ? 'bg-red-500/10' : ''
				}`}
			>
				<LuMic
					size={20}
					className={isRecording ? 'text-red-500' : ''}
				/>

				{/* 🔴 recording indicator */}
				{isRecording && (
					<span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
				)}
			</button>
		</div>
	)
}
