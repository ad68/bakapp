import { useAxiosWithToken } from '@/hooks'
export const fetchCounty = async ({ provinceId }: any) => {
    const response = await useAxiosWithToken.post(`/sabka/admin-levels/get/counties`, { provinceId })
    return response.data
}