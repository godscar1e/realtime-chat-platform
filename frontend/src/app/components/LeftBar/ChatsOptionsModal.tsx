import { useSocket } from '@/app/SocketProvider'
import { useEffect, useState } from 'react'

import Image from 'next/image'
import CheckButton from '../ui/CheckButton'

import { LuChevronRight, LuChevronLeft, LuPlus } from 'react-icons/lu'
import { authService } from '@/app/services/auth/auth.service'

export default function ChatsOptionsModal() {
	const [openUsers, setOpenUsers] = useState(false)
	const { contactedUsers, loadContactedUsers, createGroup } = useSocket()
	const [selectedUsers, setSelectedUsers] = useState<number[]>([])

	const toggleUser = (userId: number) => {
		setSelectedUsers(prev =>
			prev.includes(userId)
				? prev.filter(id => id !== userId)
				: [...prev, userId]
		)
	}

	useEffect(() => {
		if (openUsers) {
			loadContactedUsers()
		}
	}, [openUsers])

	const handleCreateGroup = async () => {
		createGroup(selectedUsers)

		setSelectedUsers([])
		setOpenUsers(false)
	}

	const handleSignOut = async () => {
		try {
			const response = await authService.logout()
			if (response.data) {
				window.location.reload()
			}
			return response
		} catch (error) {
			console.error('Failed to sign out: ', error)
		}
	}

	if (!contactedUsers) return null

	return (
		<div className="absolute inset-0 ml-5 top-15 backdrop-blur-2xl bg-backgroundDark2/30 rounded-[32px] max-w-[244px] w-full h-[443px] shadow-2xs">
			{!openUsers ? (
				<div className="flex flex-col justify-between h-full p-3">
					<ul className="">
						<li className="cursor-pointer">
							<button
								onClick={() => setOpenUsers(!openUsers)}
								className="flex gap-5 items-center w-full cursor-pointer"
							>
								<LuPlus size={23} />
								<div className="w-full py-3 flex justify-between items-center border-b border-white/10">
									<p className="text-lg">Create group</p>
									<LuChevronRight color="white/10" />
								</div>
							</button>
						</li>
					</ul>
					<button
						onClick={handleSignOut}
						className="w-full h-9 bg-[#3d3d3f] rounded-[15px] text-lg text-red cursor-pointer"
					>
						Sign Out
					</button>
				</div>
			) : (
				<div className="w-full py-5 flex flex-col">
					<div className="relative flex items-center px-5">
						<button
							onClick={() => setOpenUsers(!openUsers)}
							className="absolute left-5 w-6 h-6 flex items-center justify-center bg-[#3d3d3f] rounded-full cursor-pointer"
						>
							<LuChevronLeft size={21} />
						</button>

						<p className="w-full text-center">Create group</p>
					</div>
					<div className="max-h-[325px] mt-[14px] overflow-y-auto scrollbar-hidden">
						{contactedUsers.map(user => {
							return (
								<div
									key={user.id}
									className="p-5 border-b border-white/10 transition-colors"
								>
									<div className="flex gap-5 justify-between items-center">
										<div className="flex gap-2 items-center">
											<Image
												src={
													user.avatarUrl ||
													'/globe.svg'
												}
												width={40}
												height={40}
												alt=""
												className="w-10 h-10 rounded-full object-cover"
											/>
											<p>{user.name}</p>
										</div>
										<CheckButton
											checked={selectedUsers.includes(
												user.id
											)}
											onChange={() => toggleUser(user.id)}
										/>
									</div>
								</div>
							)
						})}
					</div>
					<div className="max-w-[300px] w-full flex justify-center self-end">
						<button
							onClick={handleCreateGroup}
							disabled={selectedUsers.length < 2}
							className="
								w-full max-w-[150px] py-1 mt-3 text-center text-xl font-medium
								cursor-pointer bg-white/5 rounded-[10px]
								border border-white/10
								shadow-[inset_1_1px_2px_rgba(255,255,255,0.15)]
								backdrop-blur-sm
								hover:bg-green/15 hover:border-green
								transition-all duration-300 ease-in-out
								disabled:opacity-40
								disabled:cursor-not-allowed
								disabled:hover:bg-white/5
								disabled:hover:border-white/10
							"
						>
							Create
						</button>
					</div>
				</div>
			)}
		</div>
	)
}
