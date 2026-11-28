import { useAxiosWithToken } from '@/hooks'

export const fetchPlaces = async ({ provinceId, countyId, districtId, ruralDistrictId }: any) => {
    let params = {
        provinceId,
        countyId,
        districtId,
        ruralDistrictId
    }
    const response: any = await useAxiosWithToken.post(`/sabka/admin-levels/get/places`, params)
    return response.data
}