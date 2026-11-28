import { useAxiosWithToken } from '@/hooks'
export const fetchDistricts = async ({ provinceId, countyId }: any) => {
    let params = {
        provinceId,
        countyId
    }
    const response = await useAxiosWithToken.post(`/sabka/admin-levels/get/districts`, params)
    return response.data
}