import { useQuery } from '@tanstack/react-query'
import { fetchProvince } from '../../api/fetchProvince'
const useFetchProvinceQuery = () => {
    return useQuery<any>({
        queryKey: ['province-wrong'],
        queryFn: fetchProvince,
        gcTime: 0,
        staleTime: 0
    })
}
export default useFetchProvinceQuery