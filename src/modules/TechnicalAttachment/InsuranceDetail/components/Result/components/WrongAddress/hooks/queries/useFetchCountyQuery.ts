import { useQuery } from '@tanstack/react-query'
import { fetchCounty } from '../../api/fetchCounty'
const useFetchCountyQuery = ({ provinceId }: any) => {
    return useQuery<any>({
        queryKey: ['county-wrong', provinceId],
        queryFn: () => fetchCounty({ provinceId }),
        gcTime: 0,
        staleTime: 0,
        enabled: !!provinceId
    })
}
export default useFetchCountyQuery