import { useQuery } from '@tanstack/react-query'
import { fetchDistricts } from '../../api/fetchDistricts'
const useFetchDistrictsQuery = ({ provinceId, countyId }: any) => {
    return useQuery<any>({
        queryKey: ['district-wrong', countyId],
        queryFn: () => fetchDistricts({ provinceId, countyId }),
        gcTime: 0,
        staleTime: 0,
        enabled: !!countyId
    })
}
export default useFetchDistrictsQuery