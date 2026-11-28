import { STORES } from "@/constants/dbEnums";
import { clearAndUpdateReviewStore, clearStoreData, deleteRecordFromDb, getAllRecord, initOfflineDb } from "@/lib/indexdb";
import { useEffect, useState } from "react";
import type { OfflineReview } from "./locationReviews.types";
import { useAxios } from "@/hooks";
import { useAuthStore } from "@/store/authStore";
import { toastError, toastSuccess } from "@/components/kit/toast";


const useLocationReviews = () => {
    const [list, setList] = useState<Array<OfflineReview>>([])
    const [actionLoading, setActionLoading] = useState(false)
    const { setToken, token } = useAuthStore()
    const getAllData = async () => {
        const db = await initOfflineDb()
        try {
            const list = await getAllRecord(db, STORES.Reviews);
            setList(list)
        }
        catch (err: unknown) {
            console.log(err)
        }
    }

    const syncData = () => {
        setActionLoading(true)
        let data = [...list]
        data.forEach((_, index) => {
            data[index].token = token
        });
        useAxios.post("/sabka/technical/annex/sync/offline-annexes", data).then(async (res) => {
            if (res.data[0].policyId === null) {
                setToken(res.data[0].token)
                await clearAndUpdateReviewStore([])
            }
            else {
                setToken(res.data[0].token)
                await clearAndUpdateReviewStore(res.data)
            }
            getAllData()

        }).finally(() => setActionLoading(false))
    }
    const syncSingleData = (data: any) => {
        setActionLoading(true)
        let params = list.filter(el => el.id === data.id)
        /*   console.log('list', list) */
        useAxios.post("/sabka/technical/annex/sync/offline-annexes", params).then(async (res) => {
            if (res.data[0].policyId === null) {
                setToken(res.data[0].token)
                await clearAndUpdateReviewStore([])
            }
            else {
                setToken(res.data[0].token)
                await clearAndUpdateReviewStore(res.data)
            }
            getAllData()
        }).finally(() => setActionLoading(false))
    }
    const clearReviewFromIdb = async (id: any) => {
        const db = await initOfflineDb();
        try {
            await deleteRecordFromDb(db, STORES.Reviews, id);
            getAllData()
            toastSuccess("حذف شد");
        } catch (err) {
            console.error(err);
            toastError("خطا در حذف رکورد");
        }
    }
    const clearOfflineReviewsFromIdb = async () => {
        await clearStoreData("offline-db", "reviews")
    }
    const clearOfflineReview = (id: any) => {
        const question = confirm("آیا از حذف پرونده مطمئن هستید؟")
        if (question) {
            useAxios.post("/sabka/technical/annex/remove/offline-list", [id])
                .then((res) => {
                    clearReviewFromIdb(res.data[0].id)
                })
                .finally()
        }
    }
    const clearAllOfflineReview = () => {
        const question = confirm("آیا از حذف تمام پرونده ها مطمئن هستید؟")
        const ids = list.map((item) => (item.id))
        if (question) {
            useAxios.post("/sabka/technical/annex/remove/offline-list", ids)
                .then(async () => {
                    await clearOfflineReviewsFromIdb()
                    getAllData()
                })
                .finally()
        }
    }
    useEffect(() => {
        getAllData()
    }, [])


    return {
        list,
        syncData,
        actionLoading,
        clearOfflineReview,
        clearAllOfflineReview,
        syncSingleData
    }
}
export default useLocationReviews