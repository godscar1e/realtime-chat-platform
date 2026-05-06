import { useRef, useState } from 'react'

export const useVoiceRecorder = () => {
	const mediaRecorderRef = useRef<MediaRecorder | null>(null)
	const chunksRef = useRef<Blob[]>([])

	const [isRecording, setIsRecording] = useState(false)

	const startRecording = async () => {
		const stream = await navigator.mediaDevices.getUserMedia({
			audio: true
		})

		const mediaRecorder = new MediaRecorder(stream)
		mediaRecorderRef.current = mediaRecorder

		chunksRef.current = []

		mediaRecorder.ondataavailable = e => {
			chunksRef.current.push(e.data)
		}

		mediaRecorder.onstop = () => {
			stream.getTracks().forEach(track => track.stop())
		}

		mediaRecorder.start()
		setIsRecording(true)
	}

	const stopRecording = (): Promise<Blob> => {
		return new Promise(resolve => {
			if (!mediaRecorderRef.current) return

			mediaRecorderRef.current.onstop = () => {
				const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
				resolve(blob)
			}

			mediaRecorderRef.current.stop()
			setIsRecording(false)
		})
	}

	return {
		isRecording,
		startRecording,
		stopRecording
	}
}
