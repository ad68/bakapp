import { useAuthStore } from "@/store/authStore"
import { useEffect, useState } from "react"
import { registerSW } from "virtual:pwa-register"
const useUserProfile = () => {
    const { userInfo } = useAuthStore()
    const [needRefresh, setNeedRefresh] = useState(false)
    const [updateFn, setUpdateFn] = useState<null | (() => void)>(null)


    useEffect(() => {
        const updateSW = registerSW({
            onNeedRefresh() {
                setNeedRefresh(true)
                setUpdateFn(() => () => updateSW(true))
            },
            onOfflineReady() {
                console.log('اپ آماده استفاده آفلاینه')
            },
        })
    }, [])
    return {
        userInfo,
        needRefresh,
        updateFn,
        setNeedRefresh,
    }
}
export default useUserProfile