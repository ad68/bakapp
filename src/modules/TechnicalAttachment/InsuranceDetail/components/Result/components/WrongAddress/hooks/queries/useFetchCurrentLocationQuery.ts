import { useQuery } from '@tanstack/react-query'
import { fetchCurrentLocation } from '../../api/fetchCurrentLocation'
const useFetchCurrentLocationQuery = (params: any) => {
    return useQuery<any>({
        queryKey: ['currentLocation'],
        queryFn: () => fetchCurrentLocation(params),
        gcTime: 0,
        staleTime: 0
    })
}
export default useFetchCurrentLocationQuery