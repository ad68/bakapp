import PageTitle from "@/components/kit/PageTitle";
/* import useNotifications from "./Notifications.biz"; */
import NoRecord from "@/components/kit/NoRecord";
import useNotifications from "./useNotifications";
import SlidingModal from "@/components/kit/SlidingModal";
import { gregorianToJalali } from "@/utils/global";
import { cn } from "@/lib/utils";
import { XIcon } from "lucide-react";
import ListLoader from "@/components/kit/ListLoader";

export default function Index() {
    const { data, loading, dtlModalIsOpen, showDtlModal, selectedRow, hideModal } = useNotifications()
    return <>
        <PageTitle title="اعلان ها" />
        <div className="p-4 flex flex-col gap-2">
            {loading && <section className='flex justify-center'><ListLoader /></section>}
            {data?.length === 0 && !loading && <NoRecord />}
            {data?.length > 0 && !loading &&
                data.map((item: any, index: number) => (<section key={index} className={cn(item.status === "READ" ? "bg-slate-100" : "bg-white", `border relative flex flex-col gap-4  border-slate-100  p-4 pb-12 rounded-2xl h-[100px] shadow-lg`)}>
                    <section className="flex  gap-2 items-center justify-between w-full">
                        <section className="flex gap-1">
                            <span className="font-light text-slate-500 text-sm">تاریخ:</span>
                            <span className="text-sm">{gregorianToJalali(item.createdOn)}</span>
                        </section>
                        <div>
                            {item.status === "READ" && <span className="text-primary text-sm font-semibold">خوانده شده</span>}
                            {item.status === "UN_READ" && <span className="text-red-500 flex items-center text-sm font-semibold">خوانده نشده
                            </span>}
                        </div>


                    </section>
                    <footer className="absolute flex justify-between items-center bottom-1 px-2 w-full left-0">
                        <section className="flex gap-1">
                            <span className="font-light text-slate-500 text-sm">پیام:</span>
                            <span className="text-sm line-clamp-1">{item.message}</span>
                        </section>
                        <div className="flex gap-2">
                            <button onClick={() => showDtlModal(item)} className="border w-[80px] h-[30px] bg-blue-500 border-blue-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                مشاهده
                            </button>
                        </div>
                    </footer>
                </section>))
            }
        </div>
        <SlidingModal isOpen={dtlModalIsOpen}>
            <div className=" w-full py-3 mt-3 px-4">

                <div className="flex justify-between">
                    <div className="relative w-full text-2xl font-bold">جزییات پیام</div>
                    <button onClick={hideModal} className="bg-white border border-red-500 w-[120px] text-red-500 flex justify-center items-center gap-2 rounded-full py-1 px-1 text-sm">
                        <span>بستن</span>
                        <XIcon className="w-[20px]" />
                    </button>
                </div>
                <div className="border p-5 rounded-2xl mt-5">
                    {selectedRow?.message}
                </div>

            </div>
        </SlidingModal>
    </>
}
