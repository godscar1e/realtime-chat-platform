'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { userService } from '../services/user/user.service'
import { AuthContextType } from '../types/auth.types'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
	const [isLoggedIn, setIsLoggedIn] = useState(false)
	const [currentUser, setCurrentUser] = useState<number | null>(null)
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {
		const checkAuth = async () => {
			try {
				const userData = await userService.getMe()

				setCurrentUser(userData.user.id)
				setIsLoggedIn(true)
			} catch (error) {
				console.error('Auth error:', error)

				setCurrentUser(null)
				setIsLoggedIn(false)
			} finally {
				setIsLoading(false)
			}
		}

		checkAuth()
	}, [])

	return (
		<AuthContext.Provider
			value={{
				isLoggedIn,
				setIsLoggedIn,
				currentUser,
				setCurrentUser,
				isLoading
			}}
		>
			{children}
		</AuthContext.Provider>
	)
}

export const useAuth = () => {
	const context = useContext(AuthContext)

	if (!context) {
		throw new Error('useAuth must be used within AuthProvider')
	}

	return context
}
