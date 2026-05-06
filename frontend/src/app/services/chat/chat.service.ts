import { axiosWithAuth } from '@/api/interceptors'

class ChatService {
	private baseUrl = '/chat'

	// userId - это тот пользователь, с кем хотим открыть чат
	async getOrCreatePrivateChat(userId: number) {
		try {
			const response = await axiosWithAuth.get(
				`${this.baseUrl}/private/${userId}`
			)
			return response.data
		} catch (error) {
			throw error
		}
	}

	async getOrCreateGroupChat(userIds: string) {
		try {
			const { data } = await axiosWithAuth.get(`${this.baseUrl}/group`, {
				params: { userIds: userIds },
				withCredentials: true
			})
			return data
		} catch (error) {
			throw error
		}
	}

	async getChats() {
		try {
			const response = await axiosWithAuth(`${this.baseUrl}/all`)
			return response.data
		} catch (error) {
			throw error
		}
	}

	async uploadImage(file: File) {
		const formData = new FormData()
		formData.append('file', file)

		const response = await axiosWithAuth.post(
			`${this.baseUrl}/upload-media`,
			formData,
			{ headers: { 'Content-Type': 'multipart/form-data' } }
		)

		if (!response.data?.secure_url) {
			throw new Error('Failed to upload image: no URL in response')
		}

		return response.data.secure_url
	}

	async uploadVoice(file: any) {
		const formData = new FormData()
		formData.append('file', file)
		console.log('Uploading voice message, file:', file) // 🔥 Логируем файл перед загрузкой
		const response = await axiosWithAuth.post(
			`${this.baseUrl}/upload-voice`,
			formData,
			{ headers: { 'Content-Type': 'multipart/form-data' } }
		)

		if (!response.data?.url) {
			throw new Error(
				'Failed to upload voice message: no URL in response'
			)
		}

		return response.data.url
	}
}

export const chatService = new ChatService()
