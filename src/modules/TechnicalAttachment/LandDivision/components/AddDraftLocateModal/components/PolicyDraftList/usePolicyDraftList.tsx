import { isDev } from '@/config/env'
import { useAxiosWithToken } from '@/hooks'
import { normalizeWKTPolygon } from '@/utils/global'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
const usePolicyDraftList = () => {
    const [searchParams] = useSearchParams()
    const reviewId = searchParams.get("reviewId")
    const policyId = searchParams.get("policyId")
    const subjectItemId = searchParams.get("subjectItemId")

    const [data, setData] = useState<any>([])
    const [loading, setLoading] = useState(false)
    const getLocateList = () => {
        setLoading(true)
        let params = {
            policyId: policyId,
            reviewId: reviewId,
            pageNumber: 0,
            pageSize: 1000
        }
        useAxiosWithToken.post(`/sabka/draft/locate/get-for-policy`, params).then(res => {
            setData(res.data)
        }).finally(() => setLoading(false))

    }
    const locateSubjectItem = (geoInWkt: any) => {
        const question = confirm("آیا از ثبت مکان مطمئن هستید؟")
        if (question) {
            const params = {
                reviewId: reviewId && parseInt(reviewId),
                policyId: policyId && parseInt(policyId),
                subjectItemId: subjectItemId && parseInt(subjectItemId),
                subjectNotExist: false,
                geoInWkt: normalizeWKTPolygon(geoInWkt),
                isTest: isDev,
            }
            useAxiosWithToken.post("/sabka/technical/annex/add/locate-subject-item", params).finally(() => { })
        }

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
    }, [])
    return {
        loading,
        data,
        deleteLocation, locateSubjectItem
    }
}
export default usePolicyDraftList