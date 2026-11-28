import ListLoader from "@/components/kit/ListLoader";
import { toastError } from "@/components/kit/toast";
import { cn } from "@/lib/utils";
import { Eye, EyeOff, Layers } from "lucide-react";
import { useState } from "react";


export default function Index({ setHampooshaniStatus, handleShowExtraPolygons, handleHideExtraPolygons, showExtraPolygons, hampooshaniStatus, hampLoading, zoomLevel }: any) {
    const [menuIsOpen, setMenuIsOpen] = useState<boolean>(false)
    const toggleMenu = () => {
        setMenuIsOpen(!menuIsOpen)
    }
    const radioHandleChange = (e: any) => {
        if (zoomLevel >= 15) {
            setHampooshaniStatus(Number(e.target.value))
        }
        else {
            toastError("میزان بزرگ نمایی باید 15 به بالا باشد")
        }
    }
    return <>
        <section>
            <button onClick={toggleMenu} className={cn(menuIsOpen ? "bg-slate-300" : "bg-white", " flex justify-center items-center w-[40px] h-[40px] rounded-lg fixed z-[1002] top-[60px] right-2")}>
                <Layers className="text-slate-700" />
            </button>
            {
                menuIsOpen && <section className="bg-white rounded-lg fixed z-[1002] top-[110px] right-2 w-[200px] p-4 ">
                    {hampLoading && <div className="absolute top-0 left-0 w-full h-full bg-[#ffffffb5] flex justify-center items-center rounded-lg">
                        <ListLoader />
                    </div>}

                    <h3 className="text-sm font-bold text-slate-700 ">لایه های پیش فرض</h3>
                    <div className="flex items-center gap-2 my-2 ">
                        <input id="layer11" onChange={radioHandleChange} type="radio" name="agreeYear" checked={hampooshaniStatus == 1} value={1} className="w-[16px] h-[16px]" />
                        <label htmlFor="layer11" className="text-sm text-slate-700">روز جاری تا یک هفته قبل</label>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                        <input id="layer12" onChange={radioHandleChange} type="radio" name="agreeYear" checked={hampooshaniStatus == 2} value={2} className="w-[16px] h-[16px]" />
                        <label htmlFor="layer12" className="text-sm text-slate-700">بین یک و دو هفته قبل</label>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                        <input id="layer13" onChange={radioHandleChange} type="radio" name="agreeYear" checked={hampooshaniStatus == 3} value={3} className="w-[16px] h-[16px]" />
                        <label htmlFor="layer13" className="text-sm text-slate-700">بین دو و سه هفته قبل</label>
                    </div>
                    <hr className="my-1" />
                    <h3 className="text-sm font-bold text-slate-700 mb-2">لایه های صندوق بیمه</h3>
                    <div className="flex items-center gap-2 mb-2">
                        <input id="layer1" onChange={radioHandleChange} type="radio" name="agreeYear" checked={hampooshaniStatus == 20} value={20} className="w-[16px] h-[16px]" />
                        <label htmlFor="layer1" className="text-sm text-slate-700">سال زراعی 1401-1402</label>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                        <input id="layer2" onChange={radioHandleChange} type="radio" name="agreeYear" checked={hampooshaniStatus == 22} value={22} className="w-[16px] h-[16px]" />
                        <label htmlFor="layer2" className="text-sm text-slate-700">سال زراعی 1402-1403</label>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                        <input id="layer3" onChange={radioHandleChange} type="radio" name="agreeYear" checked={hampooshaniStatus == 23} value={23} className="w-[16px] h-[16px]" />
                        <label htmlFor="layer3" className="text-sm text-slate-700">سال زراعی 1403-1404</label>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                        <input id="layer4" onChange={radioHandleChange} type="radio" name="agreeYear" checked={hampooshaniStatus == 24} value={24} className="w-[16px] h-[16px]" />
                        <label htmlFor="layer4" className="text-sm text-slate-700">سال زراعی 1404-1405</label>
                    </div>
                    <button onClick={showExtraPolygons ? handleHideExtraPolygons : handleShowExtraPolygons} className={cn(showExtraPolygons ? "bg-red-500" : "bg-blue-500", "text-white px-3 py-1 text-xs rounded flex items-center gap-2")}>
                        {showExtraPolygons ? <EyeOff className="w-[20px]" /> : <Eye className="w-[20px]" />}
                        {showExtraPolygons ? "عدم نمایش همپوشانی" : "نمایش همپوشانی"}</button>
                </section>
            }

        </section>
    </>
}
