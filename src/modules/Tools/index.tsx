import CustomDatepicker from "@/components/kit/CustomDatepicker";
import PageTitle from "@/components/kit/PageTitle";
import useTools from "./useTools";
import CustomButton from "@/components/kit/CustomButton";
import CustomTextBox from "@/components/kit/CustomTextBox";
import { numberWithCommas } from "@/utils/global";

export default function Index() {
    const { fromDate, setFromDate, toDate, setToDate, getDateDiff, dateDiffResult, meter, setMeter, hectar, setHectar, hectarToMeter, meterToHectar, meterResult, hectarResult, hectarLoading, meterLoading, dateDiffLoading } = useTools()
    return <section className="px-1 pb-[60px] max-w-xl m-auto">
        <PageTitle title="محاسبه گرها" />
        <hr className="my-4 border-[2px] border-slate-800" />
        <div className="px-2 text-blue-500 font-bold">محاسبه بین دو تاریخ</div>
        <div className="flex px-2 mt-2 gap-2">
            <div>
                <span className="text-sm">از تاریخ</span>
                <CustomDatepicker value={fromDate} onChange={setFromDate} />
            </div>
            <div >
                <span className="text-sm">تا تاریخ</span>
                <CustomDatepicker value={toDate} onChange={setToDate} />
            </div>
        </div>
        <div className="flex justify-between items-center px-2 mt-2">
            <span className=" text-orange-500 font-bold">
                {dateDiffResult && `${dateDiffResult} روز`}
            </span>
            <CustomButton size="small" loading={dateDiffLoading} onClick={getDateDiff}>محاسبه</CustomButton>
        </div>
        <hr className="my-4 border-[2px] border-slate-800" />
        <div className="px-2 text-blue-500 font-bold">هکتار به متر مربع</div>
        <div className="flex px-2 mt-2 gap-2">
            <div className="w-full">
                <span className="text-sm">هکتار</span>
                <CustomTextBox value={hectar} placeholder="هکتار را وارد کنید" onChange={setHectar} />
            </div>
        </div>
        <div className="flex justify-between items-center px-2 mt-2">
            <span className=" text-orange-500 font-bold">
                {meterResult && `${numberWithCommas(meterResult)} متر مربع`}
            </span>
            <CustomButton size="small" loading={hectarLoading} onClick={hectarToMeter}>محاسبه</CustomButton>
        </div>
        <hr className="my-4 border-[2px] border-slate-800" />
        <div className="px-2 text-blue-500 font-bold">متر مربع به  هکتار</div>
        <div className="flex px-2 mt-2 gap-2">
            <div className="w-full">
                <span className="text-sm">متر مربع</span>
                <CustomTextBox value={meter} placeholder="متر مربع را وارد کنید" onChange={setMeter} />
            </div>
        </div>
        <div className="flex justify-between items-center px-2 mt-2">
            <span className=" text-orange-500 font-bold">
                {hectarResult && `${numberWithCommas(hectarResult)} هکتار`}
            </span>
            <CustomButton size="small" loading={meterLoading} onClick={meterToHectar}>محاسبه</CustomButton>
        </div>
    </section>
}
