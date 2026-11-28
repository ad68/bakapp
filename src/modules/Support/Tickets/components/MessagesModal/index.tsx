import ListLoader from "@/components/kit/ListLoader";
import useMessagesModal from "./useMessagesModal";
import { useAuthStore } from "@/store/authStore";
import { SupportIcon } from "@/assets/icons/SupportIcon";
import CustomTextArea from "@/components/kit/CustomTextArea";
import CustomButton from "@/components/kit/CustomButton";
import { downloadBase64File } from "@/utils/global";
import { Download } from "lucide-react";
import CustomInputFile from "@/components/kit/CustomInputFile";

export default function Index({ id }: any) {
    const { listLoading, data, message, setMessage, actionLoading, sendMessage, fileHandleChange, file } = useMessagesModal({ id })
    const { userInfo } = useAuthStore()
    return <div className="py-5">
        {
            listLoading && <div className="flex justify-center mt-5">
                <ListLoader />
            </div>
        }
        <div className="flex flex-col gap-3">
            {data.length > 0 && data?.map((item: any, index: number) => (<div key={index} className="flex">
                {
                    item.role === "USER" && <div className="flex flex-col gap-2 px-4 w-full">
                        <div className="flex gap-2">
                            <div className="w-[35px] h-[35px] flex-none bg-slate-100 flex justify-center items-center rounded-full">
                                {userInfo?.picture && <img className="w-[34px] h-[34px]" src={userInfo?.picture} />}
                                {!userInfo?.picture && <img className="w-[34px] h-[34px]" src=" /images/profile/no-avatar.svg" />}
                            </div>
                            <p className="p-2 py-4 bg-slate-100 w-full rounded-lg text-sm">{item.message}</p>
                        </div>

                        <div className="flex justify-start text-sm">
                            {item.fileUrl && <button className="bg-green-100 flex text-xs items-center gap-1 p-2 px-5 text-green-500 font-bold rounded-3xl" onClick={() => { downloadBase64File(item.fileUrl, "download") }}>
                                <Download size={20} />
                                <span>دانلود فایل</span>
                            </button>}
                        </div>

                    </div>
                }
                {
                    item.role === "ADMIN" && <div className="flex gap-2 px-4 w-full">
                        <p className="p-2 py-4 bg-slate-100 w-full rounded-lg text-sm">{item.message}</p>
                        <div className="w-[40px] h-[40px] flex-none bg-slate-100 rounded-full flex justify-center items-center">
                            <SupportIcon className="w-[40px]" />
                        </div>
                    </div>
                }
            </div>))}
        </div>
        <div className="p-3">
            <CustomTextArea placeholder="پیام خود را وارد کنید" value={message} onChange={(value) => setMessage(value)} />
            <CustomInputFile value={file} onChange={(e: any) => fileHandleChange(e)} className="mt-2" />
            <div className="flex justify-end">
                <CustomButton onClick={sendMessage} loading={actionLoading} disabled={message.length === 0} round className="mt-2">ارسال پیام</CustomButton>
            </div>
        </div>
    </div>
}
