
import useDraftLocationListLocateAll from "./useDraftLocationListLocateAll";
import ListLoader from "@/components/kit/ListLoader";
import NoRecord from "@/components/kit/NoRecord";
import { Link } from "react-router-dom";
import CustomTextBox from "@/components/kit/CustomTextBox";
import CustomButton from "@/components/kit/CustomButton";
import { objectToQueryString } from "@/utils/global";

export default function Index() {

    const { loading, data, locateSubjectItem, searchFields, handleSearchFilter, getLocateList, downloadLoading, getKmlFile } = useDraftLocationListLocateAll()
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
                <CustomButton size="small" onClick={getLocateList} className="w-full mt-[23px]">جستجو</CustomButton>
            </div>
        </div>
        {loading && <div className="flex justify-center py-2">
            <ListLoader />
        </div>}
        {!loading && data?.elements?.length === 0 && <NoRecord />}
        <div className="px-2 mt-2 flex flex-col gap-2 pb-[100px]">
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
                    return (
                        <section key={index} className={`border bg-white relative flex flex-col gap-4 h-auto border-slate-100  p-4  rounded-2xl shadow-lg`}>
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
                                <Link to={`/technical-attachment/draft-location-on-map-all?${objectToQueryString(params)}`} className="border w-[80px] h-[30px] bg-orange-500 border-orange-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                    ویرایش
                                </Link>
                                <button disabled={downloadLoading} onClick={() => { getKmlFile(item.id) }} className="border w-[100px] h-[30px] bg-purple-500 border-purple-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                    {downloadLoading ? "در حال دانلود..." : " دانلود kml"}
                                </button>
                                {/*   <Link to={`/technical-attachment/draft-location-on-map-view${search}&geoInWkt=${item.geoInWkt}`} className="border w-[80px] h-[30px] bg-blue-500 border-blue-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                    نمایش مکان
                                </Link> */}
                                <button onClick={() => { locateSubjectItem(item.geoInWkt) }} className="border w-[80px] h-[30px] bg-green-500 border-green-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                    ثبت مکان
                                </button>
                            </footer>
                        </section>
                    )
                })
            }
        </div>


    </>
}
