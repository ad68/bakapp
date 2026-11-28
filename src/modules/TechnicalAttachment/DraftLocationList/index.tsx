
import PageTitle from "@/components/kit/PageTitle";
import { Plus, Trash2Icon } from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import useDraftLocationList from "./useDraftLocationList";
import ListLoader from "@/components/kit/ListLoader";
import NoRecord from "@/components/kit/NoRecord";
import CustomButton from "@/components/kit/CustomButton";
import CustomPagination from "@/components/kit/CustomPagination";
export default function Index() {
    const { search } = useLocation();
    const { loading, data, deleteLocation, getCornersDataDraft, lastDraftLoading, currentPage, totalElement, setCurrentPage } = useDraftLocationList()
    return <div className="pb-[100px]">
        <PageTitle size="small" title='لیست مکان های پیش فرض' />
        <div className="flex justify-start px-2">

            <CustomButton loading={lastDraftLoading} round onClick={getCornersDataDraft}>
                <Plus />
                افزودن
            </CustomButton>
        </div>
        <hr className="my-5" />
        {loading && <div className="flex justify-center py-2">
            <ListLoader />
        </div>}
        {!loading && data?.elements?.length === 0 && <NoRecord />}
        {data?.elements?.length !== 0 && <CustomPagination currentPage={currentPage} totalPage={totalElement / 5} setCurrentPage={setCurrentPage} />}

        <div className="px-2 mt-2 flex flex-col gap-2 ">
            {!loading && data?.elements?.length > 0 &&
                data.elements.map((item: any, index: number) => (<section key={index} className={`border bg-white relative flex flex-col gap-4 h-auto border-slate-100  p-4  rounded-2xl shadow-lg`}>
                    <section className="flex flex-col gap-2 justify-start w-full">

                        <section className="flex gap-1">
                            <span className="font-light text-slate-500 text-sm">شماره بیمه نامه:</span>
                            <span>{item.policyId}</span>
                        </section>
                        <section className="flex gap-1">
                            <span className="font-light text-slate-500 text-sm">نام کشاورز:</span>
                            <span>{item?.fullName}</span>
                        </section>
                        <section className="flex gap-1">
                            <span className="font-light text-slate-500 text-sm">مساحت به هکتار:</span>
                            <span>{item.hectare}</span>
                        </section>
                        <section className="flex gap-1">
                            <span className="font-light text-slate-500 text-sm">توضیحات:</span>
                            <span>{item.description}</span>
                        </section>
                    </section>
                    <footer className="flex justify-end items-center w-full">
                        <div className="flex gap-2">

                            <Link to={`/technical-attachment/draft-location-on-map${search}&geoInWkt=${item.geoInWkt}&draftId=${item.id}&description=${item.description}`} className="border w-[80px] h-[30px] bg-orange-500 border-orange-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                ویرایش
                            </Link>
                            <button onClick={() => { deleteLocation(item.id) }} className="border w-[50px] h-[30px] bg-red-500 border-red-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                <Trash2Icon className="w-[20px]" />
                            </button>
                        </div>
                    </footer>
                </section>))
            }
        </div>
        {data?.elements?.length !== 0 && <CustomPagination currentPage={currentPage} totalPage={totalElement / 5} setCurrentPage={setCurrentPage} />}


    </div>
}
