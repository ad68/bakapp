import useProvinceRanking from "./useProvinceRanking";
import { cn } from "@/lib/utils";
import ListLoader from "@/components/kit/ListLoader";
import { GoldMedalIcon } from "@/assets/icons/GoldMedalIcon";
import { SilverMedalIcon } from "@/assets/icons/SilverMedalIcon";
import { BronzeMedalIcon } from "@/assets/icons/BronzeMedalIcon";
/* import { useEffect } from "react";
import { startCountdown } from "@/utils/global"; */
import CustomSelect from "@/components/kit/CustomSelect";
import { monthNamesRankingNumber } from "@/constants/SelectOptions";
import NoRecord from "@/components/kit/NoRecord";

export default function Index() {
    const { data, actionLoading, setSelectedMonth, selectedMonth } = useProvinceRanking()
    /*    useEffect(() => {
           const targetDate = new Date("2026-03-07T00:00:00").getTime();
           startCountdown(targetDate);
       }, []) */
    return <section className="p-2">
        {/*<section className="fixed z-[100] backdrop-blur-lg top-0 left-0 w-full h-full">
            <section className="h-full w-full flex justify-center items-center flex-col">
                <div className="font-bold">
                    زمان نمایش جدول امتیازات
                </div>
                <div className='flex gap-2 justify-center mb-3 mt-3'>
                    <Sparkles color='orange' />
                    <div className='text-center' id="countdown"></div>
                    <Sparkles color='orange' />
                </div>
            </section>
        </section>*/}
        <div className="px-2 pb-10 max-w-5xl m-auto rounded-2xl">

            <div className="mt-2">
                <div className="font-bold">ماه:</div>
                <CustomSelect options={monthNamesRankingNumber} value={selectedMonth} onChange={(value) => setSelectedMonth(value)} />
            </div>
            {actionLoading && <div className="flex justify-center mt-4"><ListLoader /></div>}
            {!actionLoading && data.length === 0 && <NoRecord />}
            {!actionLoading &&
                data.map((item: any, index: number) => (<div key={index} className={cn(index === 0 ? `shadow-[#ffd15b]` : index === 1 ? "shadow-[#acc3c5]" : index === 2 ? `shadow-[#ca6e59]` : "", `mt-2 flex justify-between gap-3 items-center rounded-2xl border shadow-md border-slate-200  px-3 w-full py-2`)}>
                    <div className="gap-2 flex items-center">
                        {index === 0 && <GoldMedalIcon className="w-[40px]" />}
                        {index === 1 && <SilverMedalIcon className="w-[40px]" />}
                        {index === 2 && <BronzeMedalIcon className="w-[40px]" />}
                        <div className="w-[30px] h-[30px] rounded-full  flex justify-center items-center font-bold">{index + 1}</div>
                        <div>
                            <p className="text-sm font-bold">{item?.provinceName}</p>
                            <p className="text-xs">{item.province}</p>
                        </div>
                    </div>
                    <div className={cn(index === 0 ? `bg-[#ffd15b] text-slate-700` : index === 1 ? "bg-[#cbe5e8] text-slate-700" : index === 2 ? `bg-[#ca6e59] text-white` : "border-blue-700 border text-blue-700", `p-1 px-2 text-sm flex-none font-semibold rounded-full`)}>{item.score} امتیاز</div>
                </div>))
            }
        </div>
    </section>
}
