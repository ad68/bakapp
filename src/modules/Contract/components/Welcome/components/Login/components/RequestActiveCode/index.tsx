import CustomButton from "@/components/kit/CustomButton";
import CustomInputNumber from "@/components/kit/CustomInputNumber";
import { useAuthStore } from "@/store/authStore";
import { InfoIcon, Smartphone } from "lucide-react";
export default function Index({ mobileNumber, setMobileNumber, requestActiveCode, actionLoading }: any) {
    const { userInfo } = useAuthStore()
    return <div className="w-full px-10">
        <div className=" flex flex-col justify-center gap-2  bg-blue-50 border border-blue-400 p-3 text-sm rounded-lg">
            <p className="flex gap-1 text-justify">
                <InfoIcon className="flex-none w-[20px] text-blue-500" />
                فرآیند احراز شماره موبایل شما فقط همین یک بار انجام خواهد شد لطفا به نکته زیر دقت فرمایید.
            </p>
            <div className="flex gap-[10px] text-justify">
                <div className="w-[10px] h-[10px] rounded-full mt-[5px] bg-red-500 flex-none"></div>
                <p> شماره موبایل حتما باید به نام کد ملی {userInfo?.username} باشد.</p>
            </div>
        </div>


        <div className="relative">
            <CustomInputNumber maxLength={11} onKeyUp={(e) => e.key === "Enter" && requestActiveCode()} className="mt-5 h-[45px]" placeholder="شماره موبایل خود را وارد کنید" value={mobileNumber} onChange={setMobileNumber} />
            <Smartphone className="absolute text-primary-400 top-3 left-2" />
        </div>
        <CustomButton loading={actionLoading} onClick={requestActiveCode} className="w-full mt-5">درخواست کد تایید</CustomButton>
    </div>
}
