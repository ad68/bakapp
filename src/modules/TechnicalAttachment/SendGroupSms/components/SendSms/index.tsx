import CustomButton from "@/components/kit/CustomButton"
import CustomDatepicker from "@/components/kit/CustomDatepicker"
import CustomSelect from "@/components/kit/CustomSelect"
/* import CustomTextBox from "@/components/kit/CustomTextBox" */
import { toastError, toastSuccess } from "@/components/kit/toast"
import { useAxiosWithToken } from "@/hooks"

import { useAuthStore } from "@/store/authStore"
import { gregorianToJalali } from "@/utils/global"
import { Undo2Icon } from "lucide-react"
import moment from "moment-jalaali"
import { useState } from "react"


export default function Index({ rowData, closeSmsModal, filter }: any) {
    const { userInfo } = useAuthStore()
    const hourOptions = Array.from({ length: 16 }, (_, i) => {
        const hour = (i + 5).toString();
        return { label: hour, value: hour };
    });
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [fromHour, setFromHour] = useState<any>("")
    const [toHour, setToHour] = useState<any>("")
    /*   const [gatheringPlace, setGatheringPlace] = useState("") */
    const [actionLoading, setActionLoading] = useState(false)
    /* useEffect(() => {
        console.log("rowData", rowData)
        console.log("filter", filter)

    }, [rowData, filter]) */
    const sendSms = () => {
        if (rowData && selectedDate && fromHour && toHour) {
            setActionLoading(true)
            if (Number(fromHour) > Number(toHour)) {
                toastError("بین ساعت نباید بزرگتر از تا ساعت باشد")
            }
            else {
                const params = {
                    ...filter,
                    policies: rowData ? rowData : [],
                    from: fromHour,
                    to: toHour,
                    dateTime: moment(selectedDate).format("YYYY-MM-DD"),
                    persianDate: gregorianToJalali(String(selectedDate)),
                    /* gatheringPlace: gatheringPlace !== "" ? `محل تجمع: ${gatheringPlace}` : "", */
                }
                console.log('params', params)
                useAxiosWithToken.post("/sabka/technical/annex/send-sms-notify-going", params).then(() => {
                    toastSuccess("پیامک با موفقیت ارسال شد")
                    closeSmsModal()
                }).finally(() => {
                    setActionLoading(false)
                })
            }

        }
        else if (filter && selectedDate && fromHour && toHour) {
            setActionLoading(true)
            if (Number(fromHour) > Number(toHour)) {
                toastError("بین ساعت نباید بزرگتر از تا ساعت باشد")
            }
            else {
                let params = {
                    ...filter,
                    from: fromHour,
                    to: toHour,
                    dateTime: moment(selectedDate).format("YYYY-MM-DD"),
                    persianDate: gregorianToJalali(String(selectedDate)),
                    /*  gatheringPlace: gatheringPlace !== "" ? `محل تجمع: ${gatheringPlace}` : "", */
                }
                console.log('params', params)
                useAxiosWithToken.post("/sabka/technical/annex/send-all-sms-notify-going", params).then(() => {
                    toastSuccess("پیامک با موفقیت ارسال شد")
                    closeSmsModal()
                }).finally(() => {
                    setActionLoading(false)
                })
            }

        }
        else {
            toastError("لطفا تمام فیلدها را پر کنید")
        }

    }


    return <section className="p-3">
        <div className="py-4 px-2 rounded-t-xl bg-blue-500">
            <span className="text-white">متن پیامک ارسالی</span>
        </div>
        <div className="border p-2 rounded-sm">
            <p>
                بیمه گذار عزیز،
                <br />
                ارزیاب بیمه، {userInfo?.fullName} در تاریخ {gregorianToJalali(String(selectedDate))} بین ساعت {fromHour} تا {toHour} جهت تکمیل بیمه نامه صندوق کشاورزی  از آبادی <span className="text-red-500">(نام آبادی)</span>  بازدید به عمل می آورد.
                <br />
                شماره تماس ارزیاب جهت هماهنگی: <span className="text-red-500">(موبایل ارزیاب)</span>
                <br />
                شرکت ارزیابی ایرانیان پوشش
                <br />
                خدمتگزار کشاورزان و دامداران

                <div className="bg-red-50 text-red-500 p-1 mt-2 rounded-md">
                    نکته:
                    موارد قرمز رنگ توسط سیستم پر می شود.
                </div>
                {/* <br />
                {
                    !gatheringPlace || gatheringPlace !== "" && <p>محل تجمع: {gatheringPlace}</p>
                } */}
            </p>
        </div>
        <div className="grid grid-cols-2">
            <div className="px-2 mt-4 relative">
                <div>انتخاب تاریخ <span className="text-red-600 absolute top-[-5px] right-[-2px]">*</span></div>
                <CustomDatepicker className="mt-2" disablePast={true} onChange={(e: any) => { setSelectedDate(e) }} value={selectedDate} />
            </div>
        </div>
        <div className="grid grid-cols-2 z-50">
            <div className="px-2 mt-2 relative">
                <div>بین ساعت <span className="text-red-600 absolute top-[-5px] right-[-2px]">*</span></div>
                <CustomSelect placeHolder="انتخاب کنید" value={fromHour} onChange={(val) => setFromHour(val)} options={hourOptions} />
            </div>
            <div className="px-2 mt-2 relative">
                <div>تا ساعت <span className="text-red-600 absolute top-[-5px] right-[-2px]">*</span></div>
                <CustomSelect placeHolder="انتخاب کنید" value={toHour} onChange={(val) => setToHour(val)} options={hourOptions} />
            </div>
        </div>
        <div className="grid grid-cols-1">
            {/* <div className="px-2 mt-2">
                <span className="text-">محل تجمع</span>
                <CustomTextBox maxLength={20} placeholder="محل تجمع را وارد کنید" value={gatheringPlace} onChange={(val) => setGatheringPlace(val)} />
                <p className="text-blue-600 text-xs mt-1">محل تجمع نمی تواند بیشتر از 20 حرف باشد</p>
            </div> */}
        </div>
        <section className="flex px-2 bg-white relative z-0  gap-2 mt-4  py-3 justify-end w-full">
            <CustomButton variant="outlined" onClick={closeSmsModal} round>
                <span>بازگشت</span>
                <Undo2Icon className="w-[20px]" />
            </CustomButton>
            <CustomButton loading={actionLoading} round onClick={sendSms}>
                <span>ارسال پیامک</span>
            </CustomButton>
        </section>
    </section>
}
