'use client'

import { LuCheck } from 'react-icons/lu'

interface GlassCheckProps {
	checked: boolean
	onChange: () => void
}

export default function GlassCheck({ checked, onChange }: GlassCheckProps) {
	return (
		<button
			onClick={onChange}
			className={`
				w-5 h-5 rounded-md flex items-center justify-center
				backdrop-blur-md bg-white/10 border border-white/20
				transition-all duration-200 cursor-pointer
				${checked ? 'bg-white/20 border-white/40' : ''}
			`}
		>
			<LuCheck
				size={14}
				className={`
					transition-all duration-200
					${checked ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}
				`}
			/>
		</button>
	)
}
