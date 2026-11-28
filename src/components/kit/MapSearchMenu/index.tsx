import CustomButton from "@/components/kit/CustomButton";
import CustomTextBox from "@/components/kit/CustomTextBox";
import { toastError } from "@/components/kit/toast";
import { cn } from "@/lib/utils";
import { utmToLatLng } from "@/utils/global";
import { SearchIcon } from "lucide-react";
import { useState } from "react";
export default function MapSearchMenu({ goToLocation }: any) {
    const [menuIsOpen, setMenuIsOpen] = useState<boolean>(false)
    const [mode, setMode] = useState<"utm" | "coordinate">("coordinate")
    const [currentLat, setCurrentLat] = useState<any>(undefined)
    const [currentLng, setCurrentLng] = useState<any>(undefined)
    const [zone, setZone] = useState<any>(undefined)
    const [northing, setNorthing] = useState<any>(undefined)
    const [easting, setEasting] = useState<any>(undefined)
    const searchLocation = () => {
        if (mode === "coordinate") {
            if (currentLat && currentLng) {
                goToLocation(currentLat, currentLng, 17)
                setMenuIsOpen(false)
            }
            else {
                toastError("طول و عرض جغرافیایی را وارد کنید")
            }
        }
        else {
            if (zone && easting && northing) {
                goToLocation(utmToLatLng(easting, northing, zone).lat, utmToLatLng(easting, northing, zone).lng, 17)
                setMenuIsOpen(false)
            }
            else {
                toastError("لطفا تمام فیلدها را پر کنید")
            }
        }
    }
    return <>
        <button onClick={() => setMenuIsOpen(true)} className={cn(menuIsOpen ? "bg-slate-300" : "bg-white", "flex justify-center items-center w-[40px] h-[40px] rounded-lg fixed z-[1001] top-[110px] right-2")}>
            <SearchIcon />
        </button>
        {
            menuIsOpen && <div className="bg-[#1d1d1d30] fixed z-[1002] flex justify-center items-center  h-full w-full left-0 top-0">
                <section className="bg-white rounded-lg w-[300px]">
                    <div className="grid grid-cols-2">
                        <button onClick={() => setMode("coordinate")} className={cn(mode === "coordinate" ? "bg-primary text-white" : "bg-slate-100 text-black", "text-sm p-2 font-semibold rounded-tr-lg ")}>بر اساس طول و عرض</button>
                        <button onClick={() => setMode("utm")} className={cn(mode === "utm" ? "bg-primary text-white" : "bg-slate-100 text-black", "text-sm p-2 font-semibold rounded-tl-lg ")}>بر اساس UTM</button>
                    </div>
                    <div className="p-4">
                        {mode === "coordinate" && <section className="flex flex-col gap-2">
                            <div className="text-xs">طول جغرافیایی</div>
                            <CustomTextBox placeholder="طول جغرافیایی را وارد کنید" value={currentLat} onChange={setCurrentLat} />
                            <div className="text-xs">عرض جغرافیایی</div>
                            <CustomTextBox placeholder="عرض جغرافیایی را وارد کنید" value={currentLng} onChange={setCurrentLng} />
                            <div className="flex justify-between">
                                <CustomButton size="small" round color="danger" onClick={() => { setMenuIsOpen(false) }}>بستن</CustomButton>
                                <CustomButton color="secondary" round size="small" onClick={searchLocation}>جستجو</CustomButton>
                            </div>
                        </section>}
                        {mode === "utm" && <section className="flex flex-col gap-2">
                            <div className="text-xs flex justify-end font-bold">hemisphere : N</div>
                            <div className="text-xs">zone</div>
                            <CustomTextBox placeholder="zone را وارد کنید" value={zone} onChange={setZone} />
                            <div className="text-xs">northing</div>
                            <CustomTextBox placeholder="northing را وارد کنید" value={northing} onChange={setNorthing} />
                            <div className="text-xs">easting</div>
                            <CustomTextBox placeholder="easting را وارد کنید" value={easting} onChange={setEasting} />
                            <div className="flex justify-between">
                                <CustomButton size="small" round color="danger" onClick={() => { setMenuIsOpen(false) }}>بستن</CustomButton>
                                <CustomButton color="secondary" round size="small" onClick={searchLocation}>جستجو</CustomButton>
                            </div>
                        </section>}
                    </div>

                </section>
            </div>
        }
    </>
}
