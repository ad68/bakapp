import { useAxiosWithToken } from "@/hooks";
export const wrongAddress = (data: any): Promise<any> =>
    useAxiosWithToken.post(`/sabka/technical/annex/locate/result/worng-address`, data)