import { useAxiosWithToken } from '@/hooks'
import { downloadKml, objectToQueryString } from '@/utils/global'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
const useDraftLocationList = () => {
    const [searchParams] = useSearchParams()
    const { pathname } = useLocation()
    const [searchFields, setSearchFields] = useState(
        {
            nationalCode: searchParams.get("nationalCode") ?? undefined,
            fullName: searchParams.get("fullName") ?? undefined,
            policyId: searchParams.get("policyId") ?? undefined,
        })
    /* const { search } = useLocation(); */
    const navigation = useNavigate()
    const [data, setData] = useState<any>([])
    const [currentPage, setCurrentPage] = useState(0)
    const [totalElement, setTotalElement] = useState(0)
    const [loading, setLoading] = useState(false)
    const [downloadLoading, setDownloadLoading] = useState(false)
    const [lastDraftLoading, setLastDraftLoading] = useState(false)
    const getLocateList = () => {
        let pageNo = searchParams.get("pageNo") ? Number(searchParams.get("pageNo")) - 1 : 0;
        console.log('pageNo', pageNo)
        setLoading(true)
        let params = {
            policyId: searchFields.policyId,
            nationalCode: searchFields.nationalCode,
            fullName: searchFields.fullName,
            pageNumber: pageNo,
            pageSize: 5
        }
        useAxiosWithToken.post(`/sabka/draft/locate/get-all`, params).then(res => {
            setData(res.data)
            setTotalElement(res.data.totalElements)
        }).finally(() => setLoading(false))

    }
    const handleSearchFilter = (field: any, value: any) => {
        setSearchFields({ ...searchFields, [field]: value })
    }
    const getCornersDataDraft = () => {
        setLastDraftLoading(true)
        useAxiosWithToken.post("/sabka/draft/locate/get-overlay-map-by-filter").then(res => {
            console.log('res.data', res.data)
            if (res.data.length > 0) {
                navigation(`/technical-attachment/draft-location-on-map-all?lat=${res.data[0]?.geoInfo.coordinates[0][0][1]}&lng=${res.data[0]?.geoInfo.coordinates[0][0][0]}`)
            }
            else {
                navigation(`/technical-attachment/draft-location-on-map-all`)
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
    const goToPage = (value: any) => {
        /*  const allUndefined = Object.values(searchFields).every(val => val === undefined);
         const allEmpty = Object.values(searchFields).every(val => val === ""); */
        navigation(`${pathname}?pageNo=${(parseInt(value) + 1)}&${objectToQueryString(searchFields)}`)
    }
    const handleSearch = () => {
        navigation(`${pathname}?pageNo=1&${objectToQueryString(searchFields)}`)
    }
    useEffect(() => {
        getLocateList()
        setCurrentPage(searchParams.get("pageNo") ? Number(searchParams.get("pageNo")) - 1 : 0)
    }, [searchParams])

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

    return {
        loading,
        downloadLoading,
        data,
        deleteLocation,
        searchFields,
        handleSearchFilter,
        handleSearch,
        getCornersDataDraft,
        lastDraftLoading,
        goToPage,
        totalElement,
        currentPage,
        getKmlFile
    }
}
export default useDraftLocationList