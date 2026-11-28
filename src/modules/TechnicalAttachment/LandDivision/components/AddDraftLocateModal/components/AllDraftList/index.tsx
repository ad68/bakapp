import CustomTextBox from "@/components/kit/CustomTextBox";
import useAllDraftList from "./useAllDraftList"

import ListLoader from "@/components/kit/ListLoader";
import NoRecord from "@/components/kit/NoRecord";
import { CheckIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import CustomButton from "@/components/kit/CustomButton";


export default function Index({ setDraftId, draftId }: any) {
    const { search } = useLocation();
    const { loading, data, searchFields, handleSearchFilter, getLocateList } = useAllDraftList()
    return <>
        <div className="grid grid-cols-2 gap-2 px-3 mt-4">
            <div className="">
                <span className="text-xs">کد ملی:</span>
                <CustomTextBox size="small" value={searchFields.nationalCode} onChange={(value) => handleSearchFilter("nationalCode", value)} />
            </div>
            <div className="">
                <span className="text-xs">شماره بیمه نامه:</span>
                <CustomTextBox size="small" value={searchFields.policyId} onChange={(value) => handleSearchFilter("policyId", value)} />
            </div>
            <div className="">
                <span className="text-xs">نام کشاورز:</span>
                <CustomTextBox size="small" value={searchFields.fullName} onChange={(value) => handleSearchFilter("fullName", value)} />
            </div>
            <div className="">
                <CustomButton size="small" color="secondary" onClick={getLocateList} className="w-full mt-[23px]">جستجو</CustomButton>
            </div>
        </div>

        <hr className="mt-2" />
        {loading && <div className="flex justify-center py-2">
            <ListLoader />
        </div>}
        {!loading && data?.elements?.length === 0 && <NoRecord />}
        <div className="px-2 mt-2 flex flex-col gap-2 pb-[100px]">
            {!loading && data?.elements?.length > 0 &&
                data.elements.map((item: any, index: number) => (<section key={index} className={`border bg-white relative flex flex-col gap-4 h-auto border-slate-100  p-4  rounded-2xl shadow-lg`}>
                    <section className="flex items-center gap-1">
                        <span className="font-light text-slate-500 text-sm">شماره بیمه نامه:</span>
                        <span>{item.policyId}</span>
                    </section>
                    <section className="flex items-center gap-1">
                        <span className="font-light text-slate-500 text-sm">نام کشاورز:</span>
                        <span>{item?.fullName}</span>
                    </section>
                    <section className="flex items-center gap-1">
                        <span className="font-light text-slate-500 text-sm">مساحت به هکتار:</span>
                        <span>{item.hectare}</span>
                    </section>
                    <section className="flex items-center gap-1">
                        <span className="font-light text-slate-500 text-sm">کد ملی:</span>
                        <span>{item.nationalCode}</span>
                    </section>
                    <section className="flex items-center gap-1">
                        <span className="font-light text-slate-500 text-sm">توضیحات:</span>
                        <span>{item.description}</span>
                    </section>
                    <footer className="flex justify-between items-center w-full">
                        {draftId == item.id ? <div className="flex items-center gap-2 border bg-blue-100 border-[#e9edff] text-blue-500 p-1 px-2 rounded-full">
                            <span className="text-sm font-bold">انتخاب شده</span>
                            <CheckIcon size={18} />
                        </div> : <div></div>}
                        <div className="flex gap-1">
                            <Link to={`/technical-attachment/draft-location-on-map-all${search}&geoInWkt=${item.geoInWkt}&draftId=${item.id}&description=${item.description}`} className="border w-[80px] h-[30px] bg-orange-500 border-orange-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                ویرایش
                            </Link>
                            <button onClick={() => { setDraftId(item.id) }} className="border w-[80px] h-[30px] bg-green-500 border-green-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                انتخاب
                            </button>
                        </div>

                    </footer>
                </section>))
            }
        </div>


    </>
}
