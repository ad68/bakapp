import { toastError, toastSuccess } from "@/components/kit/toast"
import { useAxiosWithToken } from "@/hooks"
import { bulkSaveToIDB, clearStore, getAllRecord, getPaginatedDataFromIDB } from "@/lib/indexdb"
import { useEffect, useState } from "react"
import type { SendGroupSmsFilter } from "./sendGroupSms.types";
import { addRecordToDb, initOfflineDb } from "@/lib/indexdb"
import { STORES } from "@/constants/dbEnums"
import { useAuthStore } from "@/store/authStore";
const initialState: SendGroupSmsFilter = {
    provinceId: "",
    countyId: "",
    districtId: "",
    ruralDistrictId: "",
    placeId: "",
};
const useSendGroupToOffline = () => {
    const { token, userInfo } = useAuthStore()
    const [filter, setFilter] = useState<SendGroupSmsFilter>(initialState)
    const [data, setData] = useState<any>([])
    const [allRecords, setAllRecords] = useState<any>()
    const [loading, setLoading] = useState(false)
    const [hasFetched, setHasFetched] = useState(false)
    const [currentPage, setCurrentPage] = useState<number>(1)
    const [totalPage, setTotalPage] = useState<number>(1)
    const [addToOfflineLoading, setAddToOfflineLoading] = useState(false)
    const [offlineList, setOfflineList] = useState<any>()
    const [selectedItem, _] = useState()
    const saveToDataBase = async (data: any) => {
        await bulkSaveToIDB(data);
    };
    const addReviewToOfflineListIndexDb = async (items: any) => {
        const db = await initOfflineDb()
        await db.clear(String(STORES.Reviews))
        try {
            for (const item of items) {
                await addRecordToDb(db, STORES.Reviews, item);
            }
            toastSuccess('با موفقیت به لیست آفلاین افزوده شد')
        }
        catch (err: unknown) {
            console.log("errrrr", err)
            toastError("رکورد تکراری است")
        }
    }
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
    const updateFilter = (key: keyof SendGroupSmsFilter, value: string) => {
        setFilter({ ...filter, [key]: value })
    }
    const clearFilter = () => {
        setFilter(initialState)
    }
    useEffect(() => {
        console.log("filter", filter)
    }, [filter])


    const getList = async () => {
        setLoading(true);

        const data = filter
        try {
            const res = await useAxiosWithToken.post("/sabka/technical/annex/search/locate-reviews", data);
            setAllRecords(res.data)
            const aaa = [...res.data]
            await clearStore()
            await saveToDataBase(aaa);
            setHasFetched(true)
            setTimeout(() => {
                setLoading(false)
            }, 100);

            loadList(1)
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

    const sendAllCaseToOffline = () => {

        const question = confirm("آیا از افزودن همه پرونده ها به آفلاین مطمئن هستید؟")
        if (question) {
            if (isOfflineReviewsChanged()) {
                toastError("پرونده‌های آفلاین تغییر کرده‌اند؛ تا تعیین تکلیف، امکان آفلاین کردن پرونده جدید نیست.")
            }
            else {
                setAddToOfflineLoading(true)
                let params = {
                    annexOfflineInputDTOs: allRecords?.map((item: any) => ({ policyId: item.policyId, token: token, username: userInfo?.username }))
                }
                useAxiosWithToken.post("/sabka/technical/annex/add/group-offline-list", params)
                    .then((res) => {
                        addReviewToOfflineListIndexDb(res.data)
                    })
                    .finally(() => {
                        setAddToOfflineLoading(false)
                    })
            }

        }


    }
    useEffect(() => {
        getList()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if (hasFetched) {
            loadList(currentPage)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentPage])
    useEffect(() => {
        console.log('allRecords', allRecords)
        if (allRecords) {
            console.log('allRecords', allRecords?.map((item: any) => ({ policyId: item.policyId, token: token, username: userInfo?.username })))
        }
    }, [allRecords])
    return {
        data,
        loading,
        currentPage,
        getList,
        setCurrentPage,
        updateFilter,
        filter,
        totalPage,
        selectedItem,
        clearFilter,
        addToOfflineLoading,
        sendAllCaseToOffline,
        offlineList
    }
}
export default useSendGroupToOffline