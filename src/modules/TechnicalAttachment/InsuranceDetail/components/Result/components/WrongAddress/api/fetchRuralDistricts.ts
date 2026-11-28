import { useAxiosWithToken } from '@/hooks'
export const fetchRuralDistricts = async ({ provinceId, countyId, districtId, ruralDistrictId }: any) => {
    let params = {
        provinceId,
        countyId,
        districtId,
        ruralDistrictId
    }
    const response = await useAxiosWithToken.post(`/sabka/admin-levels/get/rural-districts`, params)
    return response.data
}