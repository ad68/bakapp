import { useAxios } from '@/hooks'
import { useAuthStore } from '@/store/authStore'
/* import { useOfflineStore } from '@/store/useOfflineStore' */
import { useEffect, useState } from 'react'
const useActionCount = () => {
    const [data, setData] = useState<any>(0)
    const { userInfo } = useAuthStore()
    const { token } = useAuthStore()
    const [actionLoading, setActionLoading] = useState(false)
    /* const { isOnline } = useOfflineStore() */
    const getList = () => {
        setActionLoading(true)
        let formData = new FormData()
        formData.append('token', token ? token : "")
        formData.append('nationalCode', userInfo?.username ? userInfo.username : "")
        useAxios.post("/sabka/logs/count/locate-result", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }).then(res => { setData(res.data) }).finally(() => setActionLoading(false))
    }
    useEffect(() => {
        if (userInfo?.username) {
            getList()
        }

    }, [userInfo])

    return {
        data,
        actionLoading
    }
}
export default useActionCount