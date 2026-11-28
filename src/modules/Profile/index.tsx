import { UserIcon } from "@/assets/icons/UserIcon"
import { Bot, Calculator, IdCard, MapPin, RefreshCw, ShieldCheck, Tickets, Wallet } from "lucide-react"
import useUserProfile from "./useUserProfile"
import { useOfflineStore } from "@/store/useOfflineStore"
import ProfileLink from './components/ProfileLink'
import { SupportIcon } from "@/assets/icons/SupportIcon"
import { ContractIcon } from "@/assets/icons/ContractIcon"
export default function Index() {
    const { userInfo, needRefresh, updateFn, setNeedRefresh } = useUserProfile()
    const { isOnline } = useOfflineStore()

    return <main className='m-auto  pb-[60px] max-w-full'>
        <div className={`h-[250px] rounded-b-[82px] flex flex-col gap-4 justify-center items-center bg-gradient-to-b ${isOnline ? `from-primary to-[#247f4d]` : `from-offline to-offline-900`} overflow-hidden relative z-0`}>
            <div className="w-[100px] h-[100px] bg-slate-200 border-[2px] border-slate-500 shadow-xl rounded-full overflow-hidden mt-[-80px]">
                <img src={userInfo?.picture ? `data:image/jpg;base64,${userInfo?.picture}` : "/images/profile/no-avatar.svg"} className="w-[100px]" alt="" />
            </div>
            <p className="text-2xl font-bold text-white">ارزیاب عزیز خوش آمدید</p>
        </div>
        <div className="w-[350px] h-[120px] px-[15px]  flex justify-between items-center relative overflow-hidden gap-4  m-auto mt-[-80px] rounded-[10px] shadow-2xl bg-white">
            <div className="w-full flex flex-col gap-4">
                <div className="flex items-center gap-1">
                    <UserIcon className="w-[18px] text-primary" />
                    <span className="text-xs">نام کاربری:</span>
                    <span className="text-xs font-bold">{userInfo?.username}</span>
                </div>
                <div className="flex items-center gap-1">
                    <UserIcon className="w-[18px] text-primary" />
                    <span className="text-xs">نام و نام خانوادگی:</span>
                    <span className="text-xs font-bold">{userInfo?.fullName}</span>
                </div>
                <div className="flex items-center gap-1">
                    <MapPin className="w-[18px] text-primary" />
                    <span className="text-xs">{userInfo?.displayName}</span>
                </div>
            </div>
        </div>
        <div className="px-6 mt-8 font-bold flex items-center gap-1">
            <Bot size={25} />
            <span>بازوها</span>
        </div>
        <div className="px-6 mt-3 grid grid-cols-3  gap-3">
            <ProfileLink title="مدیریت قراردادها" link="/contract" icon={<ContractIcon className="text-green-500 w-[35px]" />} />
            <ProfileLink title="محاسبه گرها" link="/tools" icon={<Calculator className="text-green-500" size={30} />} />
            <ProfileLink title="دانلود کارت شناسایی" link="/id-card" icon={<IdCard className="text-green-500" size={30} />} isNew={true} />
            {/*  <ProfileLink title="دانلود فیش حقوقی" link="/salary-slip" icon={<ReceiptIcon className="text-green-500" size={30} />} isNew={true} /> */}
            <ProfileLink title="بیمه درمان تکمیلی" icon={<ShieldCheck className="text-green-500" size={30} />} comingSoon={true} />
            <ProfileLink title="کیف پول" icon={<Wallet className="text-green-500" size={30} />} comingSoon={true} />

        </div>
        <div className="px-4">
            <hr className="mt-4" />
        </div>
        <div className="px-6 mt-4 font-bold flex gap-1 items-center">
            <SupportIcon />
            <span>پشتیبانی</span>
        </div>
        <div className="px-6 mt-3 grid grid-cols-3  gap-3">
            <ProfileLink title="گروه پشتیبانی" link="https://ble.ir/join/4dZtrHW1wj" icon={<img src="/bale.png" className="w-[20px]" />} type="a" />
            <ProfileLink title="تیکت ها" link="/support/tickets" icon={<Tickets className="text-green-500 w-[35px]" />} isNew={true} />

        </div>
        <hr className="my-2" />
        {(needRefresh && updateFn) ? (
            <>
                <button onClick={() => {
                    updateFn()
                    setNeedRefresh(false)
                }} className="px-6 mt-4 bg-slate-100 rounded-lg p-2 m-auto font-bold flex gap-1 items-center">
                    <RefreshCw />
                    <span>به روز رسانی</span>
                </button></>
        ) : <div className="px-2 text-center text-sm font-bold mt-5 text-primary">شما در حال استفاده از آخرین نسخه اپلیکیشن هستید</div>}


    </main>
}
