import { ArrowLeft, CheckCircle2Icon, Clock, Download } from "lucide-react"
import useOverview from "./useOverview"
import CustomButton from "@/components/kit/CustomButton"
import { cn } from "@/lib/utils"
import { useNegotiationStore } from "@/store/negotiationStore"

import { useEffect } from "react"
import PageTitle from "@/components/kit/PageTitle"
import ListLoader from "@/components/kit/ListLoader"
/* import { toastError } from "@/components/kit/toast" */


const OverviewBox = ({ status, startAction, title, number }: any) => {
    return (
        <>
            <div className={cn(status === "passed" ? "bg-green-100 text-green-500 border-r-[5px] border-green-500" : status === "start" || status === "pending" ? "border-r-[5px] border-blue-500 bg-slate-50 text-slate-700" : "bg-slate-50 text-slate-700 border-r-[5px] border-slate-500", " rounded-lg p-2 relative h-[60px] flex gap-2 overflow-hidden items-center justify-between")}>
                <div className="font-semibold flex items-center gap-2 text-[13px] ">
                    <div className="bg-slate-400 flex-none flex w-[30px] h-[30px] rounded-full justify-center items-center text-white">{number}</div>
                    <span>{title}</span>
                </div>
                {status === "start" && <CustomButton round color="secondary" size="small"
                    onClick={startAction} className="">
                    <span>شروع</span>
                    <ArrowLeft className="w-[20px]" />
                </CustomButton>}
                {status === "pending" && <div className="w-[100px] h-[32px] bg-yellow-500 text-white rounded-full flex gap-2 justify-center items-center"
                    onClick={startAction}>
                    <span className="text-sm">در انتظار</span>
                    <Clock className="w-[20px]" />
                </div>}
                {status === "passed" && <div className="h-[100px] flex justify-center items-center w-[100px] bg-green-500 rounded-full absolute left-[-10px]">
                    <CheckCircle2Icon size={40} className="text-white" />
                </div>}
            </div>
        </>

    )
}
const PhotosOverviewBox = ({ status, startAction, title, personalInfoStatus, number }: any) => {
    useEffect(() => {
        console.log('personalInfoStatus', personalInfoStatus)
    }, [])
    const hasChildren = (value: any) => {
        if (value !== null && value !== "" && value !== undefined && value > 0) {
            return true
        }
        else {
            return false
        }
    }
    const { employee } = useNegotiationStore()
    return (
        <div>
            <div className={cn(status === "passed" ? "bg-green-100 text-green-500 border-r-[5px] border-green-500 " : status === "start" || status === "pending" ? "border-r-[5px] border-blue-500 bg-slate-50 text-slate-700" : "bg-slate-50 text-slate-700 border-r-[5px]  border-slate-500", " rounded-lg p-2  relative h-[60px] flex gap-2 overflow-hidden items-center justify-between")}>
                <div className="font-semibold flex items-center gap-2 text-[13px]">
                    <div className="bg-slate-400 flex w-[30px] h-[30px] rounded-full justify-center items-center text-white">{number}</div>
                    <span>{title}</span>

                </div>
                {status === "start" && <CustomButton round className="shadow-md" color="secondary" size="small" onClick={startAction} >
                    <span>شروع</span>
                    <ArrowLeft className="w-[20px]" />
                </CustomButton>}
                {status === "pending" && <div className="w-[100px] h-[32px] bg-yellow-500 text-white rounded-full flex gap-2 justify-center items-center"
                    onClick={startAction}>
                    <span className="text-sm">در انتظار</span>
                    <Clock className="w-[20px]" />
                </div>}
                {status === "passed" && <div className="h-[100px] flex justify-center items-center w-[100px] bg-green-500 rounded-full absolute left-[-10px]">
                    <CheckCircle2Icon size={40} className="text-white" />
                </div>}

            </div>
            {((personalInfoStatus === "INITIAL_INFORMATION" || personalInfoStatus === "IDENTITY_PERSONAL_PHOTOS" || personalInfoStatus === "IDENTITY_PERSONAL_EXTRA" || personalInfoStatus === "INITIAL_INFORMATION" || personalInfoStatus === "IDENTITY_PERSONAL_PHOTOS" || personalInfoStatus === "IDENTITY_CHILD_PHOTOS")) &&
                <div className="bg-slate-50 h-auto  w-[95%] m-auto  border border-slate-200  rounded-b-3xl p-3">
                    <div className="flex gap-2 justify-between bg-slate-200 p-2 rounded-lg items-center">
                        <span>مدارک ارزیاب</span>
                        {(personalInfoStatus === "IDENTITY_PERSONAL_PHOTOS" || personalInfoStatus === "IDENTITY_PHOTOS" || personalInfoStatus === "IDENTITY_PERSONAL_EXTRA" || personalInfoStatus === "IDENTITY_CHILD_PHOTOS") && <CheckCircle2Icon size={22} className="text-green-500" />}
                    </div>
                    <div className="flex gap-2 justify-between mt-1 bg-slate-200 p-2 rounded-lg items-center">
                        <span>مدارک آموزشی (اختیاری)</span>
                        {(personalInfoStatus === "IDENTITY_PERSONAL_PHOTOS" || personalInfoStatus === "IDENTITY_PHOTOS" || personalInfoStatus === "IDENTITY_CHILD_PHOTOS") && <CheckCircle2Icon size={22} className="text-green-500" />}
                    </div>
                    {employee?.maritalStatus === "MARRIED" && <div className="flex gap-2 justify-between mt-1 bg-slate-200 p-2 rounded-lg items-center">
                        <span>مدارک همسر</span>
                        {(personalInfoStatus === "IDENTITY_PHOTOS" || personalInfoStatus === "IDENTITY_CHILD_PHOTOS" || personalInfoStatus === "IDENTITY_PHOTOS") && <CheckCircle2Icon size={22} className="text-green-500" />}
                    </div>}
                    {hasChildren(employee?.numberChildren) && <div className="flex gap-2 justify-between mt-1 bg-slate-200 p-2 rounded-lg items-center">
                        <span>مدارک فرزند</span>
                        {personalInfoStatus === "IDENTITY_PHOTOS" && <CheckCircle2Icon size={22} className="text-green-500" />}
                    </div>}
                </div>
            }

        </div>

    )
}
export default function Index({ setCurrentStep, setContractStep, goToExtraStep, goToPartnerStep, goToChildrenStep }: any) {
    const { employee, settlement, contract, contractLoading } = useOverview()
    return <section className="px-3">
        <PageTitle title="مدیریت قراردادها" backUrl="/profile" />
        <hr className="border-[1px] border-slate-500" />
        <div className="bg-slate-50 rounded-xl mt-2">
            <div className=" p-2 px-3 rounded-lg flex gap-1 text-blue-700 font-bold">
                <span> نام و نام خانوادگی:</span>
                <span>{employee?.firstName} {employee?.lastName}</span>
            </div>
            <div className="p-2 px-3 rounded-lg flex gap-1 text-red-500 font-bold">
                <span>سال 1405</span>

            </div>
        </div>
        <section className="mt-2 border p-4 shadow-lg rounded-2xl flex flex-col gap-3">
            <OverviewBox
                title="اطلاعات اصلی"
                number={1}
                status={(employee?.personalInfoStatus === "WARRANTY" || employee?.personalInfoStatus === "INITIAL_INFORMATION" || employee?.personalInfoStatus === "IDENTITY_PERSONAL_EXTRA" || employee?.personalInfoStatus === "IDENTITY_PERSONAL_PHOTOS" || employee?.personalInfoStatus === "IDENTITY_PHOTOS" || employee?.personalInfoStatus === "IDENTITY_CHILD_PHOTOS" || employee?.personalInfoStatus === "DIGITAL_CONTRACT" || employee?.personalInfoStatus === "INITIAL_CONTRACT" || employee?.personalInfoStatus === "FINALIZED_CONTRACT") ? "passed" : employee?.personalInfoStatus === null ? "start" : ""}
                startAction={() => {
                    setCurrentStep(1);
                    setContractStep(3)
                }} />
            <PhotosOverviewBox
                title="عکس های هویتی"
                number={2}
                personalInfoStatus={employee?.personalInfoStatus}
                status={(employee?.personalInfoStatus === "WARRANTY" || employee?.personalInfoStatus === "IDENTITY_PHOTOS" || employee?.personalInfoStatus === "DIGITAL_CONTRACT" || employee?.personalInfoStatus === "INITIAL_CONTRACT" || employee?.personalInfoStatus === "FINALIZED_CONTRACT") ? "passed" : employee?.personalInfoStatus === "INITIAL_INFORMATION" || employee?.personalInfoStatus === "IDENTITY_PERSONAL_PHOTOS" || employee?.personalInfoStatus === "IDENTITY_PERSONAL_EXTRA" || employee?.personalInfoStatus === "IDENTITY_CHILD_PHOTOS" ? "start" : ""}
                startAction={() => {
                    if (employee?.personalInfoStatus === "IDENTITY_PERSONAL_EXTRA") {
                        goToExtraStep()
                    }
                    else if (employee?.personalInfoStatus === "IDENTITY_PERSONAL_PHOTOS") {
                        goToPartnerStep()
                    }
                    else if (employee?.personalInfoStatus === "IDENTITY_CHILD_PHOTOS") {
                        goToChildrenStep()
                    }
                    setCurrentStep(3);
                    setContractStep(3)
                }} />
            <OverviewBox
                title="امضای قرارداد دیجیتال"
                status={(employee?.personalInfoStatus === "WARRANTY" || employee?.personalInfoStatus === "DIGITAL_CONTRACT" || employee?.personalInfoStatus === "INITIAL_CONTRACT" || employee?.personalInfoStatus === "FINALIZED_CONTRACT") ? "passed" : employee?.personalInfoStatus === "IDENTITY_PHOTOS" ? "start" : ""}
                number={3}
                startAction={() => {
                    setCurrentStep(4);
                    setContractStep(3)
                }} />
            <OverviewBox
                number={4}
                title="قرارداد در انتظار تایید کارشناس"
                status={employee?.personalInfoStatus === "WARRANTY" || employee?.personalInfoStatus === "INITIAL_CONTRACT" || employee?.personalInfoStatus === "FINALIZED_CONTRACT" ? "passed" : employee?.personalInfoStatus === "DIGITAL_CONTRACT" ? "pending" : ""}
            />
            <OverviewBox
                number={5}
                title="بارگزاری ضمانتنامه (چک یا سفته)"
                status={(employee?.personalInfoStatus === "FINALIZED_CONTRACT") ? "passed" : employee?.personalInfoStatus === "WARRANTY" ? "start" : ""}
                startAction={() => {
                    setCurrentStep(6);
                    setContractStep(3)
                }} />
            <OverviewBox
                number={6}
                title="قرارداد نهایی و تایید شده است"
                status={employee?.personalInfoStatus === "FINALIZED_CONTRACT" ? "passed" : employee?.personalInfoStatus === "FINALIZED_CONTRACT" ? "pending" : ""}
            />
        </section>
        {contractLoading && employee?.personalInfoStatus === "FINALIZED_CONTRACT" && <div className="flex justify-center mt-3">
            <ListLoader />
        </div>}
        {employee?.personalInfoStatus === "FINALIZED_CONTRACT" && <div className="mt-5 flex flex-col gap-2">
            {contract &&
                <a
                    href={`data:application/pdf;base64,${contract}`}
                    download="contract.pdf"
                    className=" bg-slate-100 relative rounded-full w-[260px] m-auto px-4 py-3 flex text-sm  justify-center text-slate-700 font-bold gap-2"
                >
                    <div className="absolute w-[44px] text-white flex justify-center  top-0 right-0 h-full  items-center bg-blue-500 rounded-full"><Download size={20} /></div>
                    دانلود قرارداد (PDF)
                </a>
            }

            {settlement &&
                <a
                    href={`data:application/pdf;base64,${settlement}`}
                    download="settlement.pdf"
                    className=" bg-slate-100 relative rounded-full w-[260px] m-auto px-4 py-3 flex text-sm  justify-center text-slate-700 font-bold gap-2"
                >

                    <div className="absolute w-[44px] text-white flex justify-center  top-0 right-0 h-full  items-center bg-orange-400 rounded-full"><Download size={20} /></div>

                    دانلود تسویه حساب (PDF)

                </a>
            }
        </div>}

        {/*   <hr className="mt-5" />
        <div className="mt-2">
            <div className="flex gap-1 items-center">
                <BadgeInfo />
                <span className="font-bold">راهنما</span>
            </div>
            <div>آموزش </div>
        </div> */}
        {/*  <section className="flex items-center justify-between border border-slate-100 rounded-sm mt-2 p-2">
            <span>افزودن مدارک آموزشی</span>
            <CustomButton round color="secondary" size="small"
                onClick={() => {
                    setCurrentStep(3);
                    setContractStep(3);
                    setDocumentStep(3)
                }} className="">
                <span>افزودن</span>
                <PlusIcon className="w-[20px]" />
            </CustomButton>
        </section> */}
    </section>
}
