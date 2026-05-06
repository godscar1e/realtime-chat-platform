import { IMessage } from '@/app/types/chat.types'
import EmojiPicker from 'emoji-picker-react'
import { useState } from 'react'

interface MessageReactionProps {
	message: IMessage
	isMine: boolean
	addReaction: (messageId: IMessage['id'], emoji: string) => void
}

export default function MessageReactions({
	message,
	isMine,
	addReaction
}: MessageReactionProps) {
	const [openReaction, setOpenReaction] = useState<number | null>(null)
	const quickReactions = ['👍', '❤️', '😂', '🔥', '😮']

	return (
		<div className="">
			{!isMine ? (
				<div
					className="
                  absolute -top-10 left-0
                  opacity-0 group-hover:opacity-100
                  transition
                  z-10
                "
				>
					<div className="flex gap-1 bg-black/80 backdrop-blur-xl p-1 rounded-full shadow-lg">
						{quickReactions.map(emoji => (
							<button
								key={emoji}
								onClick={() => addReaction(message.id, emoji)}
								className="hover:scale-125 transition text-lg"
							>
								{emoji}
							</button>
						))}

						<button
							onClick={() => setOpenReaction(message.id)}
							className="px-1"
						>
							+
						</button>
					</div>
				</div>
			) : (
				<div className=""></div>
			)}

			{/* picker */}
			{openReaction === message.id && (
				<div className="absolute bottom-full left-0 z-50">
					<EmojiPicker
						// emojiStyle="apple"
						// theme="dark"
						onEmojiClick={emoji => {
							addReaction(message.id, emoji.emoji)
							setOpenReaction(null)
						}}
					/>
				</div>
			)}

			{/* reactions */}
			{message.reactions?.length > 0 && (
				<div className="flex gap-1 mt-1">
					{message.reactions.map((r, i) => (
						<div
							key={i}
							className="bg-white/10 px-2 py-0.5 rounded-full text-xs"
						>
							{r.emoji}
						</div>
					))}
				</div>
			)}
		</div>
	)
}
