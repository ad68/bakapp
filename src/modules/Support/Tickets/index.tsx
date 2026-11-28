import PageTitle from "@/components/kit/PageTitle";
import useTickets from "./useTickets";
import CustomPagination from "@/components/kit/CustomPagination";
import ListLoader from "@/components/kit/ListLoader";
import NoRecord from "@/components/kit/NoRecord";
import CustomButton from "@/components/kit/CustomButton";
import { EyeIcon, Plus } from "lucide-react";
import SlidingModal from "@/components/kit/SlidingModal";
import AddTicketModal from "./components/AddTicketModal";
import MessagesModal from "./components/MessagesModal";
export default function Index() {
    const { data, loading, currentPage, totalElement, setCurrentPage, addTicketModalIsOpen, selectedId, setSelectedId, setAddTicketModalIsOpen, getTickets, messagesModalIsOpen, setMessagesModalIsOpen } = useTickets()
    return <section className="pb-[120px]">
        <PageTitle title="تیکت های پشتیبانی" />
        <div className="flex justify-start px-2">
            <CustomButton onClick={() => { setAddTicketModalIsOpen(true) }} round>
                <Plus />
                <span>افزودن</span>
            </CustomButton>
        </div>
        {loading && <div className="flex justify-center py-2">
            <ListLoader />
        </div>}
        {!loading && totalElement === 0 && <NoRecord />}
        {totalElement !== 0 && !loading && <CustomPagination currentPage={currentPage} totalPage={totalElement / 5} setCurrentPage={setCurrentPage} />}
        <div className="px-2 mt-2 flex flex-col gap-2 ">
            {!loading && data?.length > 0 &&
                data.map((item: any, index: number) => (<section key={index} className={`border bg-white relative flex flex-col gap-4 h-auto border-slate-100  p-4  rounded-2xl shadow-lg`}>
                    <section className="flex flex-col gap-2 justify-start w-full">
                        <section className="flex items-center gap-1">
                            <span className="font-light text-slate-500 text-sm">بخش:</span>
                            <span className="text-sm">{item.departmentName}</span>
                        </section>
                        <section className="flex items-center gap-1">
                            <span className="font-light text-slate-500 text-sm">شماره موبایل:</span>
                            <span className="text-sm">{item?.mobileNumber}</span>
                        </section>
                        <section className="flex items-center gap-1">
                            <span className="font-light text-slate-500 text-sm">بخش مربوطه:</span>
                            <span className="text-sm">{item?.departmentName}</span>
                        </section>
                        <section className="flex items-center gap-1">
                            <span className="font-light text-slate-500 text-sm">عنوان:</span>
                            <span className="text-sm">{item.ticketSubject}</span>
                        </section>
                        <section className="flex items-center gap-1">
                            <span className="font-light text-slate-500 text-sm">وضعیت:</span>
                            <span className="text-sm">{item.ticketStatus === "OPEN" && <div className="text-blue-500 font-bold">باز</div>}</span>
                            <span className="text-sm">{item.ticketStatus === "CLOSED" && <div className="text-red-500 font-bold">بسته شده</div>}</span>
                            <span className="text-sm">{item.ticketStatus === "RESOLVED" && <div className="text-green-500 font-bold">حل شده</div>}</span>
                            <span className="text-sm">{item.ticketStatus === "IN_PROGRESS" && <div className="text-yellow-500 font-bold">در حال انجام</div>}</span>
                        </section>
                    </section>
                    <footer className="flex justify-end items-center w-full">
                        <div className="flex gap-2">
                            <button onClick={() => { setMessagesModalIsOpen(true); setSelectedId(item.id) }} className="border px-2 h-[30px] bg-green-500 border-green-500 shadow-md text-[12px] flex justify-center text-white items-center gap-2 rounded-full">
                                <EyeIcon className="w-[20px] text-white" />
                                مشاهده
                            </button>
                        </div>
                    </footer>
                </section>))
            }
        </div>
        {totalElement !== 0 && !loading && <CustomPagination currentPage={currentPage} totalPage={totalElement / 5} setCurrentPage={setCurrentPage} />}
        <SlidingModal title="افزودن تیکت" onClose={() => { setAddTicketModalIsOpen(false) }} isOpen={addTicketModalIsOpen}>
            <AddTicketModal getTickets={getTickets} onClose={() => { setAddTicketModalIsOpen(false) }} />
        </SlidingModal>
        <SlidingModal title="تیکت ها" onClose={() => { setMessagesModalIsOpen(false) }} isOpen={messagesModalIsOpen}>
            <MessagesModal id={selectedId} />
        </SlidingModal>
    </section>
}
