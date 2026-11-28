import OtpInputs from "@/components/kit/OtpInputs";
import CountDown from './components/CountDown'
import useVerifyActiveCode from "../../hooks/useVerifyActiveCode";
import CustomButton from "@/components/kit/CustomButton";
import { RotateCcw, Undo2Icon } from "lucide-react";
export default function Index({ requestActiveCode, mobileNumber, goToRequestACtiveCode, setContractStep, getContractInfo }: any) {
    const { activeCode, setActiveCode, login, resendBtnState, setResendBtnState, reloadTimer, actionLoading } = useVerifyActiveCode({ requestActiveCode, mobileNumber, setContractStep, getContractInfo })
    return <section className="m-auto w-full px-10">
        <div className="flex justify-end items-center mt-5">

            <button onClick={goToRequestACtiveCode} className="text-blue-500 bg-white flex gap-1 items-center">
                <span>بازگشت</span>
                <Undo2Icon className="w-[22px]" />
            </button>
        </div>
        <h1 className="text-sm text-center mt-8">کد فعالسازی را وارد کنید</h1>
        <div className="">
            <OtpInputs activeCode={activeCode} setActiveCode={setActiveCode} login={login} />
            {
                !resendBtnState && <CountDown totalCount={180} reload={true} resendBtnState={false} setResendBtnState={setResendBtnState} />
            }
            {resendBtnState && <section className="flex justify-center mt-2 items-center relative pt-[5px]">
                <button onClick={reloadTimer} className="disabled:text-slate-300 text-[14px]  gap-[8px]  text-[#0076FD] flex items-center font-medium bg-transparent transition-all duration-400 mt-4" >
                    <RotateCcw />
                    <div className="mt-[2px]">درخواست مجدد کد فعالسازی</div>
                </button>
                {/*  {loginLoading && <section className="resendCode_Loader"></section>} */}
            </section>}
            <CustomButton onClick={login} loading={actionLoading} className="w-full mt-3">ورود</CustomButton>
        </div>
    </section>
}
