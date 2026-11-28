
import { useAxiosWithToken } from '@/hooks'
import { useQuery } from '@tanstack/react-query'
const useFetchUserInfoQuery = () => {
    const { error, data, refetch, isFetching } = useQuery<any>({
        queryKey: ['user-info'],
        queryFn: async () => {
            const response: any = await useAxiosWithToken.post(
                `/sabka/sso/auth`,
            )
            return response.data
        },
        staleTime: 600 * 60 * 1000,
        gcTime: 1440 * 60 * 1000,
        enabled: false
    })
    return { isFetching, error, data, refetch }
}

export default useFetchUserInfoQuery