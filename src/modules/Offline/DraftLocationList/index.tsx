import PageTitle from "@/components/kit/PageTitle";
import useDraftLocationList from "./useDraftLocationList";
import Card from './components/Card'

import CustomButton from "@/components/kit/CustomButton";
import { PlusIcon, Trash2Icon, UploadCloudIcon } from "lucide-react";
import NoRecord from "@/components/kit/NoRecord";
import { Link } from "react-router-dom";
export default function Index() {
    const { list, syncData, actionLoading, clearOfflineReview, clearAllOfflineReview } = useDraftLocationList()
    return <main className="pb-[80px]">
        <PageTitle size="small" title="مکان های پیش فرض آفلاین" />
        <div className="px-2 flex gap-2 justify-center">
            <CustomButton loading={actionLoading} disabled={list.length === 0} color="secondary" className="w-full" onClick={() => syncData()}>
                همگام سازی  به  آنلاین
                <UploadCloudIcon />
            </CustomButton>
            <CustomButton loading={actionLoading} disabled={list.length === 0} color="danger" className="w-full" onClick={() => clearAllOfflineReview()}>
                حذف تمام مکان ها
                <Trash2Icon className="w-[20px]" />
            </CustomButton>
        </div>
        <hr className="mt-5 mb-2" />
        <Link to="/offline/draft-location-on-map-all" className="px-2 flex gap-2 justify-center">
            <CustomButton className="w-full mt-2" >
                افزودن
                <PlusIcon />
            </CustomButton>

        </Link>
        {/* <div className="bg-slate-100 py-1 rounded-lg text-center m-2 text-xs">
            <span>تعداد کل پرونده های آفلاین : </span>
            <span className="font-bold text-lg">{list.length}</span>
        </div> */}

        {list.map((item, index: number) => (<Card clearOfflineReview={clearOfflineReview} key={index} id={item.id} expireDate={item.expireDate} isError={item.isError} item={item} actionLoading={actionLoading} />))}
        {list.length === 0 && <NoRecord />}
    </main>
}
