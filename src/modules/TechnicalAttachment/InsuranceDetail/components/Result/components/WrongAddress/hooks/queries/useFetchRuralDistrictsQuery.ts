import { useQuery } from '@tanstack/react-query'
import { fetchRuralDistricts } from '../../api/fetchRuralDistricts'
const useFetchRuralDistrictsQuery = ({ provinceId, countyId, districtId }: any) => {
    return useQuery<any>({
        queryKey: ['rural-district-wrong', districtId],
        queryFn: () => fetchRuralDistricts({ provinceId, countyId, districtId }),
        gcTime: 0,
        staleTime: 0,
        enabled: !!districtId
    })
}
export default useFetchRuralDistrictsQuery