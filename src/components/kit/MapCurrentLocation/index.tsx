import { latLngToUTM } from "@/utils/global"
import { ChevronDown, ChevronUpIcon } from "lucide-react"
import { useMemo, useState } from "react"

export default function MapCurrentLocation({ lat, lng }: { lat: string, lng: string }) {
    const [utmIsOpen, setUtmIsOpen] = useState<boolean>(false)
    const utm = useMemo(() => {
        let result = latLngToUTM(lat, lng)
        return result
    }, [lat, lng])
    return <div className="w-full">
        {utmIsOpen && <div>
            <div className="flex w-full text-white pt-1 text-xs bg-[#bd083fdb] justify-between px-[5px]">
                <div className="flex gap-[2px]">zone : {utm.zone}</div>
                <div className="flex gap-[2px]">hemisphere : {utm.hemisphere}</div>
            </div>
            <div className="flex w-full text-white pb-1  text-xs bg-[#bd083fdb] justify-between px-[5px]">
                <div className="flex gap-[2px]">easting : {utm.easting}</div>
                <div className="flex gap-[2px]">northing : {utm.northing}</div>
            </div>
        </div>}
        <div className="flex w-full relative text-white py-1 text-xs bg-slate-700 justify-between px-[5px]">
            <div className="absolute flex w-full top-[-10px] justify-center">
                <button onClick={() => setUtmIsOpen(!utmIsOpen)} className="bg-orange-400 p-[2px] flex justify-center items-center rounded-full">
                    {utmIsOpen && <ChevronDown size={22} />}
                    {!utmIsOpen && <ChevronUpIcon size={22} />}
                </button>
            </div>
            <div className="flex gap-[2px]">طول : {lat}</div>
            <div className="flex gap-[2px]">عرض : {lng}</div>
        </div>
    </div>
}
