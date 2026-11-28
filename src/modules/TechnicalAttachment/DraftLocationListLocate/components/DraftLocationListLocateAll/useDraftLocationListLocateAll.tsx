import { isDev } from '@/config/env'
import { useAxiosWithToken } from '@/hooks'
import { downloadKml, normalizeWKTPolygon } from '@/utils/global'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'


const useDraftLocationListLocateAll = () => {
    const [searchParams] = useSearchParams()
    const reviewId = searchParams.get("reviewId")
    const policyId = searchParams.get("policyId")
    const [downloadLoading, setDownloadLoading] = useState(false)
    const subjectItemId = searchParams.get("subjectItemId")
    const [searchFields, setSearchFields] = useState({ nationalCode: undefined, fullName: undefined, policyId: undefined })

    const [data, setData] = useState<any>([])
    const [loading, setLoading] = useState(false)
    const getLocateList = () => {
        setLoading(true)
        let params = {
            policyId: searchFields.policyId,
            nationalCode: searchFields.nationalCode,
            fullName: searchFields.fullName,
            pageNumber: 0,
            pageSize: 1000
        }
        useAxiosWithToken.post(`/sabka/draft/locate/get-all`, params).then(res => {
            setData(res.data)
        }).finally(() => setLoading(false))

    }
    const handleSearchFilter = (field: any, value: any) => {
        setSearchFields({ ...searchFields, [field]: value })
    }
    const getKmlFile = (id: any) => {
        setDownloadLoading(true)
        let params = {
            id: id
        }
        useAxiosWithToken.post("/sabka/draft/locate/get-kml-file", params).then((res) => {
            downloadKml(res.data, `draft-polygon-${id}`)
        }).finally(() => {
            setDownloadLoading(false)
        })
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
        deleteLocation, locateSubjectItem,
        searchFields,
        setSearchFields,
        handleSearchFilter,
        getLocateList, downloadLoading, getKmlFile
    }
}
export default useDraftLocationListLocateAll