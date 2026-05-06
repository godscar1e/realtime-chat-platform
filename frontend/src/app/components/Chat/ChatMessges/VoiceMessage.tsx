'use client'

import WaveSurfer from 'wavesurfer.js'
import { useEffect, useRef, useState } from 'react'
import { LuPlay, LuPause } from 'react-icons/lu'

export default function VoiceMessage({
	audioUrl,
	isMine
}: {
	audioUrl: string
	isMine?: boolean
}) {
	const containerRef = useRef<HTMLDivElement | null>(null)
	const waveRef = useRef<WaveSurfer | null>(null)

	const [isPlaying, setIsPlaying] = useState(false)
	const [currentTime, setCurrentTime] = useState(0)
	const [duration, setDuration] = useState(0)

	useEffect(() => {
		if (!containerRef.current) return

		const wave = WaveSurfer.create({
			container: containerRef.current,
			height: 15,
			waveColor: '#92929D',
			progressColor: '#3b82f6',
			cursorWidth: 0,
			barWidth: 2,
			barGap: 2,
			barRadius: 4,
			normalize: true
		})

		waveRef.current = wave

		let isMounted = true

		wave.load(audioUrl).catch(err => {
			if (err?.name !== 'AbortError') {
				console.error(err)
			}
		})

		wave.on('ready', () => {
			if (!isMounted) return
			setDuration(wave.getDuration())
		})

		wave.on('audioprocess', () => {
			if (!isMounted) return
			setCurrentTime(wave.getCurrentTime())
		})

		wave.on('finish', () => {
			if (!isMounted) return

			setIsPlaying(false)
			setCurrentTime(0)
		})

		return () => {
			isMounted = false

			try {
				wave.destroy()
			} catch (err) {
				console.log(err)
			}
		}
	}, [audioUrl])

	const togglePlay = () => {
		if (!waveRef.current) return

		waveRef.current.playPause()
		setIsPlaying(prev => !prev)
	}

	const formatTime = (time: number) => {
		const m = Math.floor(time / 60)
		const s = Math.floor(time % 60)
		return `${m}:${s < 10 ? '0' : ''}${s}`
	}

	return (
		<div
			className={`flex items-center gap-3 h-[65px] mb-1 px-3 py-2 rounded-2xl w-fit max-w-[300px] ${
				isMine ? 'bg-blue-500' : 'bg-black/20 backdrop-blur-xl'
			}`}
		>
			{/* ▶️ кнопка */}
			<button
				onClick={togglePlay}
				className={`flex items-center justify-center w-9 h-9 rounded-full transition ${
					isMine ? 'bg-white' : 'bg-blue-500 hover:bg-blue-600'
				}`}
			>
				{isPlaying ? (
					<LuPause
						size={18}
						className="text-black"
					/>
				) : (
					<LuPlay
						size={18}
						className="text-black ml-[2px]"
					/>
				)}
			</button>
			<div className="">
				{/* 🌊 waveform */}
				<div className="flex-1">
					<div ref={containerRef} />
				</div>

				{/* ⏱️ таймер */}
				<div className="text-[9px] text-gray-400 w-[40px] text-left">
					{isPlaying ? formatTime(currentTime) : formatTime(duration)}
				</div>
			</div>
		</div>
	)
}
