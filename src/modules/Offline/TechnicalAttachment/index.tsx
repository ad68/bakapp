
import PageTitle from "@/components/kit/PageTitle";
import { MapPinCheckIcon, MapPlusIcon } from "lucide-react";
import { Link } from "react-router-dom";
export default function Index() {
    return <>
        <PageTitle backUrl="/home" title="پیوست فنی آفلاین" />
        <section className="px-2 max-w-5xl m-auto h-[90%]">
            <div className="grid grid-cols-1 xl:grid-cols-2 md:grid-cols-1 mt-4 gap-2">
                <Link to="/offline/locate-reviews" className="w-full">
                    <section className="flex flex-col border-2 border-green-500 active:bg-green-500 shadow-lg items-center p-2 py-5 gap-2  h-auto bg-primary text-white  rounded-2xl">
                        <MapPinCheckIcon className="text-white" />
                        <span className="text-xl">
                            لیست تعیین مکان آفلاین
                        </span>
                    </section>
                </Link>
                <Link to="/offline/draft-location-list" className="w-full">
                    <section className="flex flex-col border-2 border-orange-500 active:bg-orange-500 shadow-lg items-center p-2 py-5 gap-2  h-auto bg-orange-500 text-white  rounded-2xl">
                        <MapPlusIcon className="text-white w-[30px]" />
                        <span className="text-xl">
                            مکان های پیش فرض آفلاین
                        </span>
                    </section>
                </Link>

            </div>
        </section>
    </>

}
