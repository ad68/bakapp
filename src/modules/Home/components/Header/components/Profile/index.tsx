import { useAuthStore } from "@/store/authStore"


export default function Index() {
    const { userInfo } = useAuthStore()
    return <section className="flex justify-between items-center gap-2 mt-2 ">
        {/* <img className="w-[45px] h-[45px] rounded-full" src="/images/profile/avatar.png" /> */}
        <span className="text-white font text-[15px]">
            سلام! {userInfo?.fullName} عزیز خوش آمدید
        </span>

    </section>
}
