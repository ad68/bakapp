import { plus1000 } from "@/utils/global";
import type { ActionsCountProp } from "../../../header.types";
import { useOfflineStore } from "@/store/useOfflineStore";
export default function Index({ title, count, loading }: ActionsCountProp) {
    const { isOnline } = useOfflineStore()
    return <section className="flex md:w-full flex-col items-center bg-white rounded-lg overflow-hidden">

        <section className="flex flex-col justify-center items-center  bg-white rounded-lg py-1 px-2">
            <span className=" text-[12px] text-slate-600 text-center">
                {title}
            </span>

        </section>
        <section className={`${isOnline ? "bg-[#007b38]" : `bg-slate-700`}  w-full flex justify-center h-[26px] items-center  pt-[2px] font-bold text-white`}>
            {loading ? <section className="btnLoaderGeneralCounts"></section> : count === "soon" ? "به زودی" : plus1000(count)}

        </section>
    </section>
}
