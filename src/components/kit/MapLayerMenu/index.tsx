import { useEffect, useState } from "react";
import CustomButton from "../CustomButton";
import { cn } from "@/lib/utils";
import { Map } from "lucide-react";

export default function MapLayerMenu({ mapRefInstance, currentLayerRef, layersRef, top }: { mapRefInstance: any, currentLayerRef: any, layersRef: any, top?: string }) {
    const [menuIsOpen, setMenuIsOpen] = useState<boolean>(false)
    const [currentSatellite, setCurrentSatellite] = useState<"neshan" | "google">("google");
    const switchSatelliteLayer = (type: "neshan" | "google") => {
        if (!mapRefInstance.current) return;
        const map = mapRefInstance.current;

        const nextLayer =
            type === "neshan" ? layersRef.current.neshan : layersRef.current.google;

        if (!nextLayer) return;

        if (currentLayerRef.current) {
            map.removeLayer(currentLayerRef.current);
        }

        currentLayerRef.current = nextLayer;
        currentLayerRef.current.addTo(map);
        setCurrentSatellite(type);

    };

    useEffect(() => {
        console.log('currentSatellite', currentSatellite)
    }, [currentSatellite])
    return <>
        <button onClick={() => setMenuIsOpen(true)} className={cn(menuIsOpen ? "bg-slate-300" : "bg-white", top ? top : "top-[160px]", "flex justify-center items-center w-[40px] h-[40px] rounded-lg fixed z-[1001]  right-2")}>
            <Map />
        </button>
        {/*  <CustomButton onClick={() => switchSatelliteLayer("google")} className="fixed top-[200px] right-0 z-[1000]">
            google
        </CustomButton>
        <CustomButton onClick={() => switchSatelliteLayer("neshan")} className="fixed top-[400px] right-0 z-[1000]">
            neshan
        </CustomButton> */}
        {
            menuIsOpen && <div className="bg-[#1d1d1d30] fixed z-[1002] flex justify-center items-center h-full w-full left-0 top-0">
                <section className="bg-white rounded-lg flex flex-col gap-2  w-[250px] p-4 ">
                    <div className="text-center">انتخاب نقشه</div>
                    <div className="flex justify-between">
                        <button onClick={() => { switchSatelliteLayer("google") }} className={cn(currentSatellite === "google" ? "bg-blue-500 text-white" : "bg-slate-200", "p-2 px-4 text-sm rounded-full")}>نقشه گوگل</button>
                        <button onClick={() => { switchSatelliteLayer("neshan") }} className={cn(currentSatellite === "neshan" ? "bg-blue-500 text-white" : "bg-slate-200", "p-2  px-4 text-sm rounded-full")}>نقشه ایرانی</button>
                    </div>
                    <div className="flex justify-center mt-4">
                        <CustomButton size="small" round color="danger" onClick={() => { setMenuIsOpen(false) }}>بستن</CustomButton>

                    </div>
                </section>
            </div>
        }
    </>
}
