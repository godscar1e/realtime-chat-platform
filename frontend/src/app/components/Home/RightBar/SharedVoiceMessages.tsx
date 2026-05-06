import { IVoiceMessage } from '@/app/types/chat.types'
import { useState } from 'react'
import { LuChevronDown } from 'react-icons/lu'
import VoiceMessage from '../../Chat/ChatMessges/VoiceMessage'

export default function SharedVoiceMessages({
	voiceMessages
}: {
	voiceMessages: IVoiceMessage[]
}) {
	const [sharedVoicesOpen, setSharedVoicesOpen] = useState(false)

	return (
		<div className="">
			<div className="">
				<button
					onClick={() => setSharedVoicesOpen(!sharedVoicesOpen)}
					className={`w-full  font-light ${voiceMessages.length === 0 ? 'pointer-events-none' : 'cursor-pointer'}`}
				>
					<div className="w-full flex items-center gap-2 justify-between">
						<p>Voice messages ({voiceMessages.length})</p>
						{voiceMessages.length !== 0 ? (
							<div
								className={`w-6 h-6 flex items-center justify-center rounded-xl bg-backgroundDark/1 backdrop-blur-xl transition  ease-in-out ${sharedVoicesOpen ? 'rotate-180' : ''}`}
							>
								<LuChevronDown size={18} />
							</div>
						) : (
							''
						)}
					</div>
				</button>
			</div>
			{sharedVoicesOpen && (
				<div className="mt-5 pb-5 flex flex-col gap-2 overflow-y-auto scrollbar-hidden h-[320px]">
					{voiceMessages.map(vm => (
						<div
							key={vm.id}
							className="w-full relative flex items-center gap-2"
						>
							<VoiceMessage audioUrl={vm.audioUrl!} />
						</div>
					))}
				</div>
			)}
		</div>
	)
}
