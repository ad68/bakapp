import { useAxiosWithToken } from '@/hooks'

export const fetchCurrentLocation = async (params: any) => {
    const response: any = await useAxiosWithToken.post(`/sabka/technical/annex/locate/result/get-current-location`, params)
    return response.data
}