
import PageTitle from "@/components/kit/PageTitle";
import { Plus, Trash2Icon } from "lucide-react";
import { Link } from "react-router-dom";
import useDraftLocationList from "./useDraftLocationList";
import ListLoader from "@/components/kit/ListLoader";
import NoRecord from "@/components/kit/NoRecord";
import CustomTextBox from "@/components/kit/CustomTextBox";
import CustomButton from "@/components/kit/CustomButton";
import CustomPagination from "@/components/kit/CustomPagination";
import { objectToQueryString } from "@/utils/global";
export default function Index() {
    const { loading, data, deleteLocation, handleSearchFilter, searchFields, handleSearch, getCornersDataDraft, lastDraftLoading, currentPage, totalElement, goToPage, getKmlFile, downloadLoading } = useDraftLocationList()
    return <section className="pb-[100px]">
        <PageTitle size="small" backUrl="/technical-attachment" title='لیست کل مکان های پیش فرض' />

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
                <CustomButton color="secondary" size="small" onClick={handleSearch} className="w-full mt-[23px]">جستجو</CustomButton>
            </div>
        </div>
        <hr className="my-3" />
        <div className="flex justify-start px-2 ">
            {/*  <Link to={"/technical-attachment/draft-location-on-map-all" + search} className="bg-primary rounded-full  text-white flex p-2 px-4 gap-2 items-center">
                <Plus />
                افزودن
            </Link> */}
            <CustomButton loading={lastDraftLoading} round onClick={getCornersDataDraft}><Plus />
                افزودن
            </CustomButton>
        </div>
        <hr className="my-3" />
        {data?.elements?.length !== 0 && !loading && <CustomPagination currentPage={currentPage} totalPage={totalElement / 5} setCurrentPage={(value) => goToPage((Number(value)))} />}

        {loading && <div className="flex justify-center py-2">
            <ListLoader />
        </div>}
        {!loading && data?.elements?.length === 0 && <NoRecord />}
        <div className="px-2 mt-2 flex flex-col gap-2">
            {!loading && data?.elements?.length > 0 &&
                data.elements.map((item: any, index: number) => {
                    const params = {
                        draftId: item.id,
                        description: item.description,
                        fullName: item.fullName,
                        nationalCode: item.nationalCode,
                        policyId: item.policyId,
                        geoInWkt: item.geoInWkt,
                    };
                    return (<section key={index} className={`border bg-white relative flex flex-col gap-4 h-auto border-slate-100  p-4  rounded-2xl shadow-lg`}>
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
                                <span className="font-light text-slate-500 text-sm">کد ملی:</span>
                                <span>{item.nationalCode}</span>
                            </section>
                            <section className="flex gap-1">
                                <span className="font-light text-slate-500 text-sm">توضیحات:</span>
                                <span>{item.description}</span>
                            </section>
                        </section>
                        <footer className="flex justify-end items-center w-full">
                            <div className="flex gap-2">
                                <Link to={`/technical-attachment/draft-location-on-map-all?${objectToQueryString(params)}`} className="border w-[80px] h-[30px] bg-orange-500 border-orange-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                    ویرایش
                                </Link>
                                <button disabled={downloadLoading} onClick={() => { getKmlFile(item.id) }} className="border w-[100px] h-[30px] bg-purple-500 border-purple-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                    {downloadLoading ? "در حال دانلود..." : " دانلود kml"}
                                </button>
                                <button onClick={() => { deleteLocation(item.id) }} className="border w-[50px] h-[30px] bg-red-500 border-red-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                    <Trash2Icon className="w-[20px]" />
                                </button>
                            </div>
                        </footer>
                    </section>)
                })
            }
        </div>
        {/*  {data?.elements?.length !== 0 && !loading && <CustomPagination currentPage={currentPage} totalPage={totalElement / 5} setCurrentPage={setCurrentPage} />} */}

    </section>
}
