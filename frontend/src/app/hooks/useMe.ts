import { useQuery } from '@tanstack/react-query'
import { userService } from '../services/user/user.service'

export function useMe() {
	const { data, isLoading } = useQuery({
		queryKey: ['profile'],
		queryFn: () => userService.getMe()
	})
	return { data, isLoading }
}
