import { hasValue } from "@/utils/global";
import { Trash2Icon } from "lucide-react";
import { Link } from "react-router-dom";

export default function Index({ item, isError, clearOfflineReview }: any) {

    return <section className="p-2">

        <section className={`border relative flex flex-col gap-4 ${isError ? `border-red-500` : "border-slate-300"} bg-white  p-4 pb-12 rounded-2xl h-[200px]} shadow-lg`}>

            <section className="flex justify-between w-full">
                <section className="flex items-center gap-1">
                    <span className="font-light text-slate-500 text-sm">شماره بیمه نامه:</span>
                    <span className="block text-sm break-words"> {hasValue(item?.policyId) ? item?.policyId : ""}</span>
                </section>


            </section>
            <section className="flex justify-between w-full">

                <section className="flex gap-1">
                    <span className="font-light text-slate-500 text-sm">کد ملی:</span>
                    <span className="block text-sm break-words"> {item?.nationalCode}</span>
                </section>

            </section>
            <section className="flex justify-between w-full">
                <section className="flex gap-1">
                    <span className="font-light text-slate-500 text-sm">نام کشاورز:</span>
                    <span className="block text-sm break-words"> {item?.fullName}</span>

                </section>
            </section>
            <section className="flex justify-between w-full">
                <section className="flex items-center gap-1">
                    <span className="font-light text-slate-500 text-sm"> هکتار:</span>
                    <span className="block text-sm break-words"> {item?.hectare}</span>
                </section>
            </section>
            <section className="flex justify-between w-full">
                <section className="flex items-center gap-1">
                    <span className="font-light text-slate-500 text-sm"> توضیحات:</span>
                    <span className="block text-sm break-words"> {item?.description}</span>
                </section>
            </section>


            <footer className="absolute flex justify-between bottom-2 px-2 w-full left-0">
                <div className="flex gap-2">
                    <Link to={`/offline/draft-location-on-map-all?policyId=${hasValue(item?.policyId) ? item?.policyId : ""}&draftId=${item?.draftId}&nationalCode=${item?.nationalCode}&fullName=${item?.fullName}&hectare=${item?.hectare}&description=${item?.description}&wkt=${item?.geoInWkt}`}>
                        <button className="border w-[80px] h-[30px] bg-blue-500 border-blue-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                            ویرایش
                        </button>
                    </Link>
                    {/*  <button onClick={() => syncSingleData(item)} className="border w-[80px] h-[30px] bg-purple-600 border-purple-600 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">همگام سازی</button> */}
                    <button onClick={() => { clearOfflineReview(item.draftId) }} className="border w-[50px] h-[30px] bg-red-500 border-red-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                        <Trash2Icon className="w-[20px]" />
                    </button>
                </div>

            </footer>

        </section>

    </section>
}
