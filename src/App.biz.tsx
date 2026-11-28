import { useEffect, useState } from "react"

import { registerSW } from "virtual:pwa-register"

const useApp = () => {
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
        needRefresh,
        updateFn, setNeedRefresh,
    }
}
export default useApp