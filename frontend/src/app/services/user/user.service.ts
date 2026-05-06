import { axiosWithAuth } from '@/api/interceptors'
import { IUser, IUserResponse } from '@/app/types/auth.types'

class UserService {
	private BASE_URL = '/user/profile'

	async getMe() {
		try {
			const response = await axiosWithAuth.get<IUserResponse>(
				`${this.BASE_URL}/me`,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('accessToken')}`
					}
				}
			)
			return response.data
		} catch (error) {
			throw error
		}
	}

	async getById(id: string) {
		try {
			const response = await axiosWithAuth.get<IUserResponse>(
				`${this.BASE_URL}/${id}`
			)

			return response.data
		} catch (error) {
			throw error
		}
	}

	async getByName(name: string) {
		try {
			const response = await axiosWithAuth.get<IUserResponse>(
				`${this.BASE_URL}/name/${name}`
			)

			return response.data
		} catch (error) {
			throw error
		}
	}

	async uploadAvatar(file: File) {
		const formData = new FormData()
		formData.append('avatar', file)

		const response = await axiosWithAuth.post<{ user: IUser }>(
			`${this.BASE_URL}/avatar`,
			formData,
			{ headers: { 'Content-Type': 'multipart/form-data' } }
		)
		return response.data
	}
}

export const userService = new UserService()
