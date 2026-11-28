
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

import type { CardProp } from "../../sendGroupSms.types";
import { gregorianToJalali } from "@/utils/global";
import CustomCheckbox from "@/components/kit/CustomCheckbox";

export default function Index({ item, checkBoxHandleChange, selectedCase }: CardProp) {
    const [isOpenDtl, setIsOpenDtl] = useState(false)

    return <section className="p-2">
        <section className={`border relative flex flex-col gap-4 bg-white border-slate-100  p-4 pb-12 rounded-2xl ${isOpenDtl ? `h-auto` : `h-[200px]`} shadow-lg`}>
            <section className="flex justify-between w-full">
                <section className="flex gap-1">
                    <span className="font-light text-slate-500 text-sm">بیمه نامه:</span>
                    <span className="text-sm">{item.policyId}</span>
                </section>
                <section className="flex gap-1">
                    <span className="font-light text-slate-500 text-sm">مورد:</span>
                    <span className="text-sm">{item.subjectId}</span>
                </section>
            </section>
            <section className="flex justify-between w-full">
                <section className="flex gap-1">
                    <span className="font-light text-slate-500 text-sm">شخص:</span>
                    <span className="text-sm">{item.beneficiary.title}</span>
                </section>
            </section>
            <section className="flex justify-between w-full">
                <section className="flex gap-1">
                    <span className="font-light text-slate-500 text-sm">کد ملی:</span>
                    <span className="text-sm">{item.beneficiary.nationalCode}</span>
                </section>
                <section className="flex gap-1">
                    <span className="font-light text-slate-500 text-sm">موبایل:</span>
                    <span className="text-sm">{item.beneficiary.mobile}</span>
                </section>

            </section>

            {isOpenDtl && <> <span className="w-full block bg-slate-200 h-[1px]"></span>
                <section className="flex justify-between w-full">
                </section>
                <section className="flex justify-between w-full">
                    <section className="flex gap-1">
                        <span className="font-light text-slate-500 text-sm">موضوع:</span>
                        <span className="text-sm">{item?.product}</span>
                    </section>
                    <section className="flex gap-1">
                        <span className="font-light text-slate-500 text-sm">بیمه‌شده:</span>
                        <span className="text-sm">{`${item.insured} هکتار`}</span>
                    </section>
                    {/*   <section className="flex gap-1">
                        <span className="font-light text-slate-500 text-sm">دسته طرح:</span>
                        <span className="text-sm">فراگیر اجباری	</span>
                    </section> */}
                </section>
                <section className="flex justify-between w-full">

                    <section className="flex gap-1">
                        <span className="font-light text-slate-500 text-sm">تاریخ ارجاع:</span>
                        <span className="text-sm">{gregorianToJalali(item.reviewStartDate)}</span>
                    </section>
                    <section className="flex gap-1">
                        <span className="font-light text-slate-500 text-sm">سال زراعی</span>
                        <span className="text-sm">{item.agriYear}</span>
                    </section>
                </section>
                <section className=" w-full break-words">
                    <span className="font-light text-slate-500 text-sm">منطقه:</span>
                    <span className="block text-sm break-words">{item.region}</span>
                </section>
            </>}
            <footer className="absolute flex justify-between bottom-2 px-2 w-full left-0">
                {/*  <div className="flex gap-2">


                    <button onClick={() => showSmsModal(item)} className="border px-3 h-[30px] bg-blue-500 border-blue-500 shadow-md flex justify-center items-center text-white gap-2 rounded-full">
                        <span>ارسال پیام</span>
                        <MessageCircleIcon className="w-[18px]" />
                    </button>
                </div> */}
                <div>
                    <CustomCheckbox label="انتخاب" checked={selectedCase.some(el => el == item.policyId)} onChange={(checked) => { checkBoxHandleChange(checked, item.policyId) }} />
                </div>
                <button onClick={() => setIsOpenDtl(!isOpenDtl)} className="bg-yellow-400 shadow-md w-[36px] h-[30px] flex justify-center items-center rounded-full">
                    {isOpenDtl ? <ChevronUp color="white" className="w-[20px]" /> : <ChevronDown color="white" className="w-[20px]" />}
                </button>
            </footer>

        </section>
    </section>
}
