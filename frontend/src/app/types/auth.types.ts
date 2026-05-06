import { FieldErrors, SubmitHandler, UseFormRegister } from 'react-hook-form'

export interface IAuthResponse {
	accessToken: string
	refreshToken: string
	user: IUser
}

export interface IAuthForm {
	email: string
	name?: string
	password: string
}

export interface IUser {
	id: number
	email: string
	name: string
	avatarUrl: string
	isOnline: boolean
	lastSeen: Date
}

export interface IUserResponse {
	user: IUser
}

export interface IAuthFormProps {
	isLoginForm: boolean
	register: UseFormRegister<IAuthForm>
	onSubmit: SubmitHandler<IAuthForm>
	errors: FieldErrors<IAuthForm>
}

export interface AuthContextType {
	isLoggedIn: boolean
	setIsLoggedIn: (value: boolean) => void
	currentUser: number | null
	setCurrentUser: (userId: number | null) => void
}
