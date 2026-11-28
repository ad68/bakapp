import { toastError } from "@/components/kit/toast"
import { STORES } from "@/constants/dbEnums"
import { useAxiosWithToken } from "@/hooks"
import { bulkSaveToIDB, clearStore, getAllRecord, getPaginatedDataFromIDB, initOfflineDb } from "@/lib/indexdb"
import { useLocationDeterminationStore } from "@/store/locationDeterminationStore"
import { useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"

const useCheckSpecifications = () => {
    const navigation = useNavigate()
    const [searchParams] = useSearchParams()
    const { filter } = useLocationDeterminationStore()
    const [data, setData] = useState<any>([])
    const [loading, setLoading] = useState(false)
    const [hasFetched, setHasFetched] = useState(false)
    const [currentPage, setCurrentPage] = useState<number>(Number(searchParams.get("pageNo")) ? Number(searchParams.get("pageNo")) : 1)
    const [totalPage, setTotalPage] = useState<number>(1)
    const [smsModalIsOpen, setSmsModalIsOpen] = useState(false)
    const [selectedItem, setSelectedItem] = useState()
    const [offlineList, setOfflineList] = useState<any>()
    const saveToDataBase = async (data: any) => {
        await bulkSaveToIDB(data);
    };
    const getAllOfflineList = async () => {
        const db = await initOfflineDb()
        try {
            const list = await getAllRecord(db, STORES.Reviews);
            setOfflineList(list)
        }
        catch (err: unknown) {
            console.log(err)
        }
    }
    const isOfflineReviewsChanged = () => {
        return offlineList?.some((el: any) => (el?.edited))
    }
    useEffect(() => {
        getAllOfflineList()
    }, [])
    const goToPage = (value: any) => {
        navigation(`/technical-attachment/location-determination?pageNo=${value}`)
    }
    useEffect(() => {
        setCurrentPage(searchParams.get("pageNo") ? Number(searchParams.get("pageNo")) : 1)
    }, [searchParams])
    useEffect(() => {
        console.log('isOfflineReviewsChanged()', isOfflineReviewsChanged())
        console.log('offlineList', offlineList)
    }, [offlineList])

    const showSmsModal = (value: any) => {
        setSelectedItem(value)
        setSmsModalIsOpen(true)
    }
    const closeSmsModal = () => {
        setSelectedItem(undefined)
        setSmsModalIsOpen(false)
    }
    const getList = async (pgNo?: any) => {
        setLoading(true);

        const data = filter
        try {
            const res = await useAxiosWithToken.post("/sabka/technical/annex/search/locate-reviews", data);
            const aaa = [...res.data]
            await clearStore()
            await saveToDataBase(aaa);
            setHasFetched(true)
            setTimeout(() => {
                setLoading(false)
            }, 100);
            loadList(pgNo ? pgNo : currentPage)
        } catch (error: any) {
            setLoading(false)
            toastError(error.response.data.message)
        }
    };
    async function loadList(pageNumber: number) {
        const { data, totalPages } =
            await getPaginatedDataFromIDB<Comment>(
                'myDatabase',
                'locateReviews',
                pageNumber,
                10
            );
        setData(data)
        setTotalPage(totalPages)
    }
    useEffect(() => {
        getList()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        console.log("currentPage", currentPage)
        if (hasFetched) {
            loadList(currentPage ? currentPage : 1)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentPage])
    return {
        data,
        loading,
        currentPage,
        getList,
        goToPage,
        totalPage, showSmsModal, closeSmsModal, smsModalIsOpen, selectedItem,
        isOfflineReviewsChanged
    }
}
export default useCheckSpecifications