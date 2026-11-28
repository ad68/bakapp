import { BellIcon } from "@/assets/icons/BellIcon";
import useNotification from "./Notification.biz";
import { Link } from "react-router-dom";



export default function Index() {
    const { count } = useNotification()

    return <>  <Link to="/notifications" className="relative w-[45px] h-[45px] mt-1 flex justify-center bg-white border border-white rounded-full">
        <BellIcon className={"w-[30px] text-primary"} />
        <section className="bg-red-500 flex text-white justify-center items-center  rounded-full w-[22px] h-[22px] top-[-7px] right-[-9px] absolute text-[14px] font-light ">
            {count}
        </section>
    </Link>
    </>
}
