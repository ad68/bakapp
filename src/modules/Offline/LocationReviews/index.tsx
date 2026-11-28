import PageTitle from "@/components/kit/PageTitle";
import useLocationReviews from "./locationReviews.biz";
import Card from './components/Card'
import type { OfflineReview } from "./locationReviews.types";
import CustomButton from "@/components/kit/CustomButton";
import { Trash2Icon, UploadCloudIcon } from "lucide-react";
import NoRecord from "@/components/kit/NoRecord";
export default function Index() {

    const { list, syncData, actionLoading, clearOfflineReview, clearAllOfflineReview, syncSingleData } = useLocationReviews()
    return <main className="pb-[80px]">
        <PageTitle size="small" title="لیست تعیین مکان آفلاین" />
        <div className="px-2 flex gap-2 justify-center">
            <CustomButton loading={actionLoading} disabled={list.length === 0} color="secondary" className="w-full" onClick={() => syncData()}>
                همگام سازی  به  آنلاین
                <UploadCloudIcon />
            </CustomButton>
            <CustomButton loading={actionLoading} disabled={list.length === 0} color="danger" className="w-full" onClick={() => clearAllOfflineReview()}>
                حذف تمام پرونده ها
                <Trash2Icon className="w-[20px]" />
            </CustomButton>
        </div>
        <div className="bg-slate-100 py-1 rounded-lg text-center m-2 text-xs">
            <span>تعداد کل پرونده های آفلاین : </span>
            <span className="font-bold text-lg">{list.length}</span>
        </div>

        {list.map((item: OfflineReview, index: number) => (<Card clearOfflineReview={clearOfflineReview} key={index} id={item.id} expireDate={item.expireDate} isError={item.isError} item={item.locateReviews} syncSingleData={syncSingleData} actionLoading={actionLoading} />))}
        {list.length === 0 && <NoRecord />}
    </main>
}
