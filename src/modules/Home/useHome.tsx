
import { useAuthStore } from '@/store/authStore'
import useFetchUserInfoQuery from './queries/useFetchUserInfoQuery'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { useOfflineStore } from '@/store/useOfflineStore'


const useHome = () => {
    const setUserInfo = useAuthStore((state) => state.setUserInfo)
    const userInfo = useAuthStore((state) => state.userInfo)
    const { isOnline } = useOfflineStore()
    const navigation = useNavigate()
    const logout = useAuthStore((state) => state.logout)
    const { data, error, isFetching, refetch } = useFetchUserInfoQuery()
    const queryClient = useQueryClient();
    useEffect(() => {
        if (isOnline && !userInfo) {
            refetch()
        }
    }, [isOnline])
    useEffect(() => {
        if (isOnline) {
            if (data) {
                setUserInfo(data?.sabkaActor)
            }
        }
    }, [data])
    /*  useEffect(() => {
         let params = {
             FormId: 15
         }
         axios.post("https://cs.sabka.ir/api/workflow/getFields", params, {
             headers: {
                 Authorization: "Bearer 448c98a3-d188-479a-9b1e-47ef96a0d7ce"
             }
         })
     }, []) */
    useEffect(() => {
        if (isOnline) {
            if (error) {
                logout()
                queryClient.clear()
                navigation("/")
            }
        }

    }, [error])
    useEffect(() => {
        console.log('userInfo', userInfo)
    }, [userInfo])
    return {
        data,
        isFetching
    }
}
export default useHome