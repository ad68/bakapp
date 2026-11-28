
import { validationMessages } from "@/constants/validationMessages";
import { JSONStringToObject, shamsiToMiladi } from "@/utils/global";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { z } from "zod";

import { getRecordById, initOfflineDb, updateRecordInDb } from "@/lib/indexdb";
import { STORES } from "@/constants/dbEnums";
import { useAuthStore } from "@/store/authStore";
import type { OfflineReview } from "@/modules/Offline/LocationReviews/locationReviews.types";
import { irrigationSystemOptions, ownerShipsOptions, waterResourceOptions } from "@/constants/SelectOptions";
const schema = z.object({
    F125: z.coerce.number({ required_error: validationMessages.required, invalid_type_error: "این فیلد باید عدد باشد" }).min(1, validationMessages.minLength(1)), /* شماره قطعه */
    F149: z.string().max(100, validationMessages.maxLength(100)).optional(), /* نام محلی */
    F3115: z.string().max(500, validationMessages.maxLength(500)).optional(), /* ملاحظات*/
    F126: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /* شمالا*/
    F128: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /* جنوبا*/
    F127: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /* شرقا*/
    F129: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /* غربا*/
    F131: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /* رقم بذر*/
    F132: z.any(), /*تاریخ کشت*/
    F150: z.string({ required_error: validationMessages.required }), /*نوع مالکیت*/
    F134: z.string({ required_error: validationMessages.required }), /*منبع تامین آب*/
    F2941: z.string().optional(), /*سیستم آبیاری*/
    F2942: z.coerce.number({ invalid_type_error: "این فیلد باید عدد باشد", }).optional(), /*درصد سبز شدن*/
});
type FormData = z.infer<typeof schema>;
const useCropsPrivateInfo = () => {
    const navigation = useNavigate()
    const { token } = useAuthStore()
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            F125: undefined,
            F149: undefined,
            F3115: undefined,
            F126: undefined,
            F127: undefined,
            F128: undefined,
            F129: undefined,
            F131: undefined,
            F132: undefined,
            F150: undefined,
            F134: undefined,
            F2941: undefined,
            F2942: 100,
        }
    });
    const { id } = useParams()
    const [searchParams] = useSearchParams();
    const [currentReview, setCurrentReview] = useState<OfflineReview>()
    const [policyList, setPolicyList] = useState<Array<any>>([])
    const policyItemId = searchParams.get("policyItemId")
    const rawExtraInfo = searchParams.get("rawExtraInfo")

    const getById = async () => {
        const db = await initOfflineDb();
        const review: OfflineReview = await getRecordById(db, STORES.Reviews, id ? Number(id) : 0);
        setPolicyList(review.locateReviews.policy.policyItems)
        console.log(review)
        setCurrentReview(review)
    }
    useEffect(() => {
        getById()
    }, [])
    useEffect(() => {
        if (rawExtraInfo) {
            const formValue = JSONStringToObject(rawExtraInfo)
            setTimeout(() => {
                reset({
                    F125: formValue?.F125,
                    F149: formValue?.F149,
                    F3115: formValue?.F3115,
                    F126: formValue?.F126,
                    F127: formValue?.F127,
                    F128: formValue?.F128,
                    F129: formValue?.F129,
                    F131: formValue?.F131,
                    F132: new Date(formValue?.F132),
                    F150: ownerShipsOptions.find(el => el.value === formValue?.F150)?.value,
                    F134: waterResourceOptions.find(el => el.value === formValue?.F134)?.value,
                    F2941: irrigationSystemOptions.find(el => el.value === formValue?.F2941)?.value,
                    F2942: formValue?.F2942 ? formValue?.F2942 : 0,
                })
            }, 100);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [rawExtraInfo])
    useEffect(() => {
        console.log('currentReview', currentReview)
    }, [currentReview])
    function generateExtraInfo(data: any) {
        const ownershipMap: any = {
            "1017": "خصوصی",
            "1016": "استیجاری",
            "1018": "موقوفی"
        };
        const waterSourceMap: any = {
            "1012": "چاه",
            "1013": "چشمه",
            "1014": "قنات",
            "1015": "رودخانه",
            "1074": "باران (دیم)",
            "1261": "کانال",
        };
        const irrigationMap: any = {
            "1686": "ندارد (دیم)",
            "1687": "بارانی",
            "1688": "غرقابی",
            "1689": "نواری",
        };
        function toJalali(isoDate: any) {
            const date = new Date(isoDate);
            return date.toLocaleDateString('fa-IR').replace(/-/g, '/');
        }

        return `شماره قطعه: ${data.F125} , ` +
            `نام محلی: ${data.F149}, ` +
            `ملاحظات و توضیحات: ${data.F3115}, ` +
            `شمالا: ${data.F126}, ` +
            `جنوبا: ${data.F128}, ` +
            `شرقا: ${data.F127}, ` +
            `غربا: ${data.F129}, ` +
            `رقم بذر: ${data.F131}, ` +
            `تاریخ کشت: ${toJalali(data.F132)}, ` +
            `نوع مالکیت: ${ownershipMap[data.F150] || data.F150}, ` +
            `منبع تامین آب: ${waterSourceMap[data.F134] || data.F134}, ` +
            `سیستم آبیاری: ${irrigationMap[data.F2941] || data.F2941}, ` +
            `درصد سبز شدن: ${data.F2942} درصد`;
    }

    const onSubmit = async (data: FormData) => {
        if (data.F132) {
            data.F132 = shamsiToMiladi(data.F132) + "T00:00:00"
        }
        let currentRecord = currentReview
        let arr = [...policyList]
        let recordIndex = arr.findIndex(el => el.policyItemId == policyItemId)
        let params = {
            ...arr[recordIndex],
            edited: true,
            extraInfo: generateExtraInfo(data),
            rawExtraInfo: `${JSON.stringify(data)}`,
        }
        arr[recordIndex] = params
        if (currentRecord) {
            currentRecord.token = token
            currentRecord.edited = true;
            currentRecord.locateReviews.policy.policyItems = arr
        }
        console.log("currentRecord", currentRecord)
        ///update record
        const db = await initOfflineDb();
        const task = await updateRecordInDb(db, STORES.Reviews, currentRecord);
        console.log(task);
        navigation(-1)
    };

    return {
        ownerShipsOptions,
        waterResourceOptions,
        irrigationSystemOptions,

        onSubmit,
        control,
        handleSubmit,
        errors
    }

}
export default useCropsPrivateInfo






