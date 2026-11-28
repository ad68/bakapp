import { useAxiosWithToken } from '@/hooks'
import { useEffect, useState } from 'react'

const useNotification = () => {

    const [count, setCount] = useState(0)
    const getNotificationCount = () => {
        useAxiosWithToken.post('/sabka/collaboration-notification/unread-count').then((res) => {
            console.log('data', res)
            setCount(res.data)
        })
    }

    useEffect(() => {
        getNotificationCount()
    }, [])
    return {
        count
    }
}
export default useNotification