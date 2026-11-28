
import { useAxiosWithToken } from '@/hooks'
import { useEffect, useState } from 'react'
const useNotifications = () => {

    const [data, setData] = useState<Array<any>>([])
    const [dtlModalIsOpen, setDtlModalIsOpen] = useState<boolean>(false)
    const [selectedRow, setSelectedRow] = useState<any>()
    const [loading, setLoading] = useState(false)
    const getNotificationList = () => {
        setLoading(true)
        useAxiosWithToken.post('/sabka/collaboration-notification/notification-show').then((res) => {
            setData(res.data);
            setLoading(false)
        })
            .catch(err => {
                console.log('err', err)
                setLoading(false)
            })
    }
    const getNotificationDetail = (id: number) => {
        useAxiosWithToken.post('/sabka/collaboration-notification/read/' + id).then((res) => {
            console.log('data', res)

        })
    }
    const showDtlModal = (row: any) => {
        setSelectedRow(row)
        getNotificationDetail(row.notificationId)
        setDtlModalIsOpen(true)
    }
    const hideModal = () => {
        setDtlModalIsOpen(false)
        getNotificationList()
    }
    useEffect(() => {
        getNotificationList();
    }, [])
    return {
        data,
        loading,
        dtlModalIsOpen,
        setDtlModalIsOpen,
        showDtlModal,
        selectedRow,
        hideModal
    }
}
export default useNotifications