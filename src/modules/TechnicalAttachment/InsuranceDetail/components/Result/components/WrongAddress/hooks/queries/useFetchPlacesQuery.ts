import { useQuery } from '@tanstack/react-query'
import { fetchPlaces } from '../../api/fethcPlace'
const useFetchPlacesQuery = ({ provinceId, countyId, districtId, ruralDistrictId }: any) => {
    return useQuery<any>({
        queryKey: ['places-wrong', ruralDistrictId],
        queryFn: () => fetchPlaces({ provinceId, countyId, districtId, ruralDistrictId }),
        gcTime: 0,
        staleTime: 0,
        enabled: !!ruralDistrictId
    })
}
export default useFetchPlacesQuery