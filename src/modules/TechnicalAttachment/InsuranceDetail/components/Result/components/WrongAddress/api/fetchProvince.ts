import { useAxiosWithTokenFormUrlEncoded } from '@/hooks'
export const fetchProvince = async () => {
    const response = await useAxiosWithTokenFormUrlEncoded.post(`/sabka/admin-levels/get/provinces`)
    return response.data
}