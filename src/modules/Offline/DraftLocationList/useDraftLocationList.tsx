import { STORES } from "@/constants/dbEnums";
import { clearStoreData, deleteRecordFromDb, getAllRecord, initOfflineDb } from "@/lib/indexdb";
import { useEffect, useState } from "react";

import { useAxios } from "@/hooks";

import { toastError, toastSuccess } from "@/components/kit/toast";


const useLocationReviews = () => {
    const [list, setList] = useState<Array<any>>([])
    const [actionLoading, setActionLoading] = useState(false)

    const getAllData = async () => {
        const db = await initOfflineDb()
        try {
            const list = await getAllRecord(db, STORES.AllDrafts);
            setList(list)
        }
        catch (err: unknown) {
            console.log(err)
        }
    }

    const syncData = () => {
        setActionLoading(true)
        let data = [...list]
        useAxios.post("/sabka/draft/locate/adds", data).then(() => {
            toastSuccess("عملیات با موفقیت انجام شد")
            clearOfflineReviewsFromIdb()
            getAllData()
        }).finally(() => setActionLoading(false))
    }

    const clearReviewFromIdb = async (id: any) => {
        console.log('first', id)
        const db = await initOfflineDb();
        try {
            await deleteRecordFromDb(db, STORES.AllDrafts, id);
            getAllData()
            toastSuccess("حذف شد");
        } catch (err) {
            console.error(err);
            toastError("خطا در حذف رکورد");
        }
    }
    const clearOfflineReviewsFromIdb = async () => {
        await clearStoreData("offline-db", "all-drafts")
    }
    const clearOfflineReview = (id: any) => {
        const question = confirm("آیا از حذف پرونده مطمئن هستید؟")
        if (question) {
            clearReviewFromIdb(id)
        }
    }
    const clearAllOfflineReview = async () => {
        const question = confirm("آیا از حذف تمام پرونده ها مطمئن هستید؟")

        if (question) {
            await clearOfflineReviewsFromIdb()
            getAllData()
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

    }
}
export default useLocationReviews