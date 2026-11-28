import { OfflineIcon } from "@/assets/icons/OfflineIcon";
import PageTitle from "@/components/kit/PageTitle";
import { MapPinCheckIcon, MapPlusIcon, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
export default function Index() {
    return <>
        <PageTitle backUrl="/home" title="پیوست فنی" />
        <section className="px-2 max-w-xl m-auto h-[90%]">
            <div className="grid grid-cols-1  md:grid-cols-1 mt-4 gap-2">
                <Link to="/technical-attachment/location-determination" className="w-full">
                    <section className="flex flex-col border-2 border-green-500 active:bg-green-500 shadow-lg items-center p-2 py-5 gap-2  h-auto bg-primary text-white  rounded-2xl">
                        <MapPinCheckIcon className="text-white" />
                        <span className="text-lg">
                            تعیین مکان
                        </span>
                    </section>
                </Link>
                <Link to="/technical-attachment/send-group-sms" className="w-full">
                    <section className="flex flex-col border-2 border-blue-500 active:bg-blue-500 shadow-lg items-center p-2 py-5 gap-2  h-auto bg-blue-500 text-white  rounded-2xl">
                        <MessageCircle className="text-white" />
                        <span className="text-lg">
                            ارسال پیامک گروهی
                        </span>
                    </section>
                </Link>
                <Link to="/technical-attachment/send-group-to-offline" className="w-full">
                    <section className="flex flex-col border-2 border-red-500 active:bg-red-500 shadow-lg items-center p-2 py-5 gap-2  h-auto bg-red-500 text-white  rounded-2xl">
                        <OfflineIcon className="text-white w-[30px]" />
                        <span className="text-lg">
                            افرودن گروهی پرونده ها به حالت آفلاین
                        </span>
                    </section>
                </Link>
                <Link to="/technical-attachment/draft-location-list-all" className="w-full">
                    <section className="flex flex-col border-2 border-orange-500 active:bg-orange-500 shadow-lg items-center p-2 py-5 gap-2  h-auto bg-orange-500 text-white  rounded-2xl">
                        <MapPlusIcon className="text-white w-[30px]" />
                        <span className="text-lg">
                            مکان های پیش فرض
                        </span>
                    </section>
                </Link>
            </div>
        </section>
    </>

}
