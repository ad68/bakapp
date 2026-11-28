
import BASE_URL from "@/config/api"
import { useAxios } from "@/hooks"
import { useAuthStore } from "@/store/authStore"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"

const useFooter = () => {
    const logout = useAuthStore((state) => state.logout)
    const queryClient = useQueryClient();
    const [actionLoading, setActionLoading] = useState(false)
    const { token } = useAuthStore()
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false)
    const handleLogout = () => {
        const params = {
            token
        }
        setActionLoading(true)
        useAxios.post(BASE_URL + "/sabka/sso/logout", params, {
            headers: {
                "Accept-Language": "fa"
            }
        }).then(() => {
            queryClient.clear()
            setActionLoading(false)
            logout()
        }).catch(() => {
            setActionLoading(false)
            logout()
        })
    }
    return {
        handleLogout,
        isLogoutModalOpen,
        setIsLogoutModalOpen,
        actionLoading,

    }
}
export default useFooter