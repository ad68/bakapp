import { useAxiosWithToken } from '@/hooks'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'


const useDraftLocationList = () => {
    const [searchParams] = useSearchParams()
    const { search } = useLocation();
    const navigation = useNavigate()
    const reviewId = searchParams.get("reviewId")
    const policyId = searchParams.get("policyId")
    const [data, setData] = useState<any>([])
    const [currentPage, setCurrentPage] = useState(0)
    const [totalElement, setTotalElement] = useState(0)
    const [loading, setLoading] = useState(false)
    const [lastDraftLoading, setLastDraftLoading] = useState(false)
    const getLocateList = () => {
        setLoading(true)
        let params = {
            policyId: policyId,
            reviewId: reviewId,
            pageNumber: currentPage,
            pageSize: 5
        }
        useAxiosWithToken.post(`/sabka/draft/locate/get-for-policy`, params).then(res => {
            setData(res.data)
            setTotalElement(res.data.totalElements)
        }).finally(() => setLoading(false))

    }
    const getCornersDataDraft = () => {
        setLastDraftLoading(true)
        useAxiosWithToken.post("/sabka/draft/locate/get-overlay-map-by-filter").then(res => {

            if (res.data.length > 0) {
                navigation(`/technical-attachment/draft-location-on-map${search}&lat=${res.data[0]?.geoInfo.coordinates[0][0][1]}&lng=${res.data[0]?.geoInfo.coordinates[0][0][0]}`)
            }
            else {
                navigation(`/technical-attachment/draft-location-on-map${search}`)
            }
        }).catch(() => { }).finally(() => { setLastDraftLoading(false) })
    }
    const deleteLocation = (id: any) => {
        const question = confirm("آیا از حذف پرونده مطمئن هستید؟")
        if (question) {
            useAxiosWithToken.delete(`/sabka/draft/locate/delete/${id}`)
                .then(() => {
                    getLocateList()
                })
                .finally()
        }
    }
    useEffect(() => {
        getLocateList()
    }, [currentPage])
    return {
        loading,
        data,
        deleteLocation,
        getCornersDataDraft,
        lastDraftLoading,
        currentPage,
        setCurrentPage,
        totalElement
    }
}
export default useDraftLocationList