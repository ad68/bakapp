import { useAxiosWithToken } from '@/hooks'
import moment from 'moment-jalaali'
import { useEffect, useState } from 'react'


const useProvinceRanking = () => {
    const [data, setData] = useState<any>([])
    const [actionLoading, setActionLoading] = useState(false)
    const [selectedMonth, setSelectedMonth] = useState<any>()
    const getRankingList = () => {
        setActionLoading(true)
        useAxiosWithToken.get(`/sabka/user/score/current/get-all?month=${selectedMonth}&pageSize=1500`).then(res => {
            setData(res.data.elements)
            console.log('first', res.data.elements)
        }).finally(() => setActionLoading(false))
    }
    useEffect(() => {
        setSelectedMonth(moment().format("jM"));
    }, [])
    useEffect(() => {
        if (selectedMonth) {
            getRankingList()
        }

    }, [selectedMonth])
    return {
        data,
        actionLoading,
        setSelectedMonth,
        selectedMonth,

    }
}
export default useProvinceRanking