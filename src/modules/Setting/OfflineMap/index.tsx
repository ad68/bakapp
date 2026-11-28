import CustomButton from "@/components/kit/CustomButton";
import PageTitle from "@/components/kit/PageTitle";
import { clearStoreData } from "@/lib/indexdb";
import { openDB } from "idb";
import { HardDriveDownload, MapPinIcon, TrashIcon } from "lucide-react";
import { useEffect, useState } from "react";

export default function Index() {
    const [cachedMapInfo, setCachedMapInfo] = useState<any>()

    const getMapTileData = async () => {
        const db = await openDB('tile-cache-db', 1);
        const tiles = await db.getAll('tiles');
        const totalSize = tiles.reduce((accumulator: any, currentItem: any) => {
            return accumulator + currentItem.size;
        }, 0);
        let size = (totalSize / 1000000).toFixed(1) + " مگابایت"

        setCachedMapInfo({ size: size, count: tiles.length })
    }
    const clearTileFDb = async () => {
        const question = confirm("آیا مایلید تمام نقشه ی ذخیره شده را حذف کنید؟")
        if (question) {
            await clearStoreData("tile-cache-db", "tiles")
            getMapTileData()
        }

    }
    const clearOfflineReviewsFromIdb = async () => {
        const question = confirm("آیا مایلید تمام پرونده های ذخیره شده در مرورگر را حذف کنید؟")
        if (question) {
            await clearStoreData("offline-db", "reviews")
        }

    }
    useEffect(() => {
        getMapTileData()
    }, [])
    useEffect(() => {
        console.log('cachedMapInfo', cachedMapInfo?.size)
    }, [cachedMapInfo])
    return <>
        <PageTitle title="تظیمات" />
        <div className="text-center font-semibold mt-5">نقشه های ذخیره شده</div>
        <section className="flex justify-between items-center mt-3 px-5   bg-orange-50 mx-2 p-2 rounded-lg">
            <div className="flex items-center gap-2">

                <div className="p-2 bg-orange-400 rounded-full flex justify-center items-center">
                    <HardDriveDownload className="text-white" />
                </div>
                <div>حجم نقشه ذخیره شده</div>
            </div>
            <div className="text-orange-600 font-bold">{cachedMapInfo?.size}</div>

        </section>
        <section className="flex justify-between items-center mt-3 px-5   bg-green-50 mx-2 p-2 rounded-lg">
            <div className="flex items-center gap-2">
                <div className="p-2 bg-green-400 rounded-full flex justify-center items-center">
                    <MapPinIcon className="text-white" />
                </div>

                <div>تعداد Tile های ذخیره شده</div>
            </div>
            <div className="text-green-600 font-bold">{cachedMapInfo?.count}</div>

        </section>
        <div className="flex justify-center mt-5">
            <CustomButton disabled={cachedMapInfo?.count === 0} onClick={clearTileFDb} color="danger">
                <TrashIcon />

                حذف نقشه ها
            </CustomButton></div>
        <hr className="my-5 border-[2px] border-black" />
        <div className="text-center font-semibold mt-5">مدیریت پرونده های آفلاین</div>
        <CustomButton className="m-auto mt-2" disabled={cachedMapInfo?.count === 0} onClick={clearOfflineReviewsFromIdb} color="danger">
            <TrashIcon />
            حذف پرونده های آفلاین از حافظه مرورگر
        </CustomButton>
    </>
}
