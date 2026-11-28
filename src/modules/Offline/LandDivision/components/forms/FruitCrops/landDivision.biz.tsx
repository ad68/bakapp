
import { validationMessages } from "@/constants/validationMessages";
import { getRecordById, initOfflineDb, updateRecordInDb } from "@/lib/indexdb";
import { JSONStringToObject, shamsiToMiladi } from "@/utils/global";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { nanoid } from 'nanoid';
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { z } from "zod";
/* import type { OfflineReview, PolicyItem } from "../LocationReviews/locationReviews.types"; */
import { STORES } from "@/constants/dbEnums";
import { useAuthStore } from "@/store/authStore";
import type { OfflineReview, PolicyItem } from "@/modules/Offline/LocationReviews/locationReviews.types";
const schema = z.object({
    F96: z.coerce.number({ required_error: validationMessages.required, invalid_type_error: "این فیلد باید عدد باشد" }).min(1, validationMessages.minLength(1)), /* شماره قطعه */
    F153: z.string().max(100, validationMessages.maxLength(100)).optional(), /* نام محلی */
    F70: z.string().max(500, validationMessages.maxLength(500)).optional(), /* موقعیت توپوگرافی*/
    newInsured: z.coerce.number({ required_error: validationMessages.required, invalid_type_error: "این فیلد باید عدد باشد" }).max(500, validationMessages.maxLength(500)), /* مساحت قلم جدید*/
    reason: z.string().max(500, validationMessages.maxLength(500)).optional(), /* علت*/
    F64: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /* شمالا*/
    F65: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /* جنوبا*/
    F66: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /* شرقا*/
    F67: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /* غربا*/
    F77: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /*واریته غالب*/
    F78: z.coerce.number({ invalid_type_error: "این فیلد باید عدد باشد", }).optional(), /*درصد واریته غالب*/
    F76: z.string({ required_error: validationMessages.required }).max(50, validationMessages.maxLength(50)), /*سایر واریته‌ها*/
    F72: z.string({ required_error: validationMessages.required }), /*نوع پایه*/
    F69: z.string({ required_error: validationMessages.required }), /*تناوب باردهی*/
    F74: z.string({ required_error: validationMessages.required }), /*نوع باغ*/
    F75: z.string({ required_error: validationMessages.required }), /*نوع مالکیت*/
    F86: z.coerce.number({ invalid_type_error: "این فیلد باید عدد باشد", }), /*سال احداث*/
    F88: z.coerce.number({ invalid_type_error: "این فیلد باید عدد باشد", }), /*میانگین تولید در سال آور*/
    F87: z.coerce.number({ invalid_type_error: "این فیلد باید عدد باشد", }), /*میانگین تولید در سال نا آور*/
    F83: z.coerce.number({ invalid_type_error: "این فیلد باید عدد باشد", }), /*تعداد اصله در هکتار*/
    F73: z.string({ required_error: validationMessages.required }), /*سیستم آبیاری*/
    F80: z.coerce.number({ invalid_type_error: "این فیلد باید عدد باشد", }), /*دبی آب*/
    F95: z.coerce.number({ invalid_type_error: "این فیلد باید عدد باشد", }), /*دور آبیاری*/
    F90: z.any(), /*تاریخ شروع گلدهی*/
    F91: z.any(), /*تاریخ پایان گلدهی*/
    F93: z.any(), /*تاریخ شروع برداشت*/
    F94: z.any(), /*تاریخ پایان برداشت*/
});
type FormData = z.infer<typeof schema>;
const useLandDivision = () => {
    const navigation = useNavigate()
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            F96: undefined,
            F153: undefined,
            F70: undefined,
            F64: undefined,
            F65: undefined,
            F66: undefined,
            F67: undefined,
            F77: undefined,
            F78: 100,
            F76: undefined,
            F72: undefined,
            F69: undefined,
            F74: undefined,
            F75: undefined,
            F86: undefined,
            F87: undefined,
            F88: undefined,
            F83: undefined,
            F73: undefined,
            F80: undefined,
            F95: undefined,
            F90: undefined,
            F91: undefined,
            F93: undefined,
            F94: undefined,
        }
    });
    const { id } = useParams()
    const [policyList, setPolicyList] = useState<Array<any>>([])
    const { token } = useAuthStore()
    const [searchParams] = useSearchParams();
    const rawExtraInfo = searchParams.get("rawExtraInfo")
    const virtualId = searchParams.get("virtualId")
    const newInsured = searchParams.get("newInsured")
    const reason = searchParams.get("reason")
    const newExtraInfo = searchParams.get("newExtraInfo")
    const subjectItemId = searchParams.get("subjectItemId")
    const policyItemId = searchParams.get("policyItemId")
    const [actionLoading, setActionLoading] = useState(false)
    const [currentReview, setCurrentReview] = useState<OfflineReview>()
    const ownerShipsOptions = [
        { label: "استیجاری", value: "1016" },
        { label: "خصوصی", value: "1017" },
        { label: "موقوفی", value: "1018" }]
    const waterResourceOptions = [
        { label: "چاه", value: "1012" },
        { label: "چشمه", value: "1013" },
        { label: "قنات", value: "1014" },
        { label: "رودخانه", value: "1015" },
        { label: "باران (دیم)", value: "1074" },
        { label: "کانال", value: "1261" }
    ];
    const irrigationSystemOptions = [
        { label: "ندارد (دیم)", value: "1686" },
        { label: "بارانی", value: "1687" },
        { label: "غرقابی", value: "1688" },
        { label: "نواری", value: "1689" }
    ]
    const [isOpenDtl, setIsOpenDtl] = useState<boolean>(false)
    const [isOpenDtl1, setIsOpenDtl1] = useState<boolean>(false)
    const [isInfoModalOpen, setIsInfoModalOpen] = useState(false)
    function removeKeys(obj: any, key1: any, key2: any) {
        const newObj = { ...obj };
        delete newObj[key1];
        delete newObj[key2];
        return newObj;
    }
    const getById = async () => {
        const db = await initOfflineDb();
        const review: OfflineReview = await getRecordById(db, STORES.Reviews, id ? Number(id) : 0);
        setPolicyList(review.locateReviews.policy.policyItems)
        console.log(review)
        setCurrentReview(review)
    }
    useEffect(() => {
        if (rawExtraInfo) {
            const formValue = JSONStringToObject(rawExtraInfo)
            setTimeout(() => {
                reset({
                    F96: formValue?.F96,
                    F153: formValue?.F153,
                    F70: formValue?.F70,
                    F64: formValue?.F64,
                    F65: formValue?.F65,
                    F66: formValue?.F66,
                    F67: formValue?.F67,
                    F77: formValue?.F77,
                    F78: formValue?.F78,
                    F76: formValue?.F76,
                    F72: formValue?.F72,
                    F69: formValue?.F69,
                    F74: formValue?.F74,
                    F75: formValue?.F75,
                    F86: formValue?.F86,
                    F87: formValue?.F87,
                    F88: formValue?.F88,
                    F83: formValue?.F83,
                    F73: formValue?.F73,
                    F80: formValue?.F80,
                    F95: formValue?.F95,
                    F90: formValue?.F90 ? new Date(formValue?.F90) : new Date(),
                    F91: formValue?.F91 ? new Date(formValue?.F91) : new Date(),
                    F93: formValue?.F93 ? new Date(formValue?.F93) : new Date(),
                    F94: formValue?.F94 ? new Date(formValue?.F94) : new Date(),
                })
            }, 100);
        }
        else if (newExtraInfo) {
            const formValue = JSONStringToObject(newExtraInfo)
            setTimeout(() => {
                reset({
                    newInsured: newInsured ? parseInt(newInsured) : 0,
                    reason: reason ? reason : "",
                    F96: formValue?.F96,
                    F153: formValue?.F153,
                    F70: formValue?.F70,
                    F64: formValue?.F64,
                    F65: formValue?.F65,
                    F66: formValue?.F66,
                    F67: formValue?.F67,
                    F77: formValue?.F77,
                    F78: formValue?.F78,
                    F76: formValue?.F76,
                    F72: formValue?.F72,
                    F69: formValue?.F69,
                    F74: formValue?.F74,
                    F75: formValue?.F75,
                    F86: formValue?.F86,
                    F87: formValue?.F87,
                    F88: formValue?.F88,
                    F83: formValue?.F83,
                    F73: formValue?.F73,
                    F80: formValue?.F80,
                    F95: formValue?.F95,
                    F90: formValue?.F90 ? new Date(formValue?.F90) : new Date(),
                    F91: formValue?.F91 ? new Date(formValue?.F91) : new Date(),
                    F93: formValue?.F93 ? new Date(formValue?.F93) : new Date(),
                    F94: formValue?.F94 ? new Date(formValue?.F94) : new Date(),
                })
            }, 100);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [rawExtraInfo])
    useEffect(() => {
        getById()
    }, [])
    useEffect(() => {
        console.log("policyList", policyList)
    }, [policyList])

    function generateExtraInfo(data: any) {
        const ownershipMap: any = {
            "1017": "خصوصی",
            "1016": "استیجاری",
            "1018": "موقوفی"
        };

        const irrigationSystemFruitCropsMap = [

            { "1026": "سنتی" },
            { "1028": "مدرن" },
            { "1049": "ندارد" }
        ]
        /*       const waterSourceMap: any = {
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
              }; */
        const alternateBearingMap = [
            { "1047": "سال آور" },
            { "1048": "سال ناآور" },
        ]
        const rootStockTypeMap = [
            { "1029": "پایه بذری" },
            { "1030": "پایه رویشی" }
        ]
        const orchardTypeMap = [
            { "1020": "یکدست" },
            { "1021": "غالب" },
            { "1022": "مخلوط" },
            { "1023": "فیلر" },
            { "1024": "درختان پراکنده و حاشیه", },
        ]
        function toJalali(isoDate: any) {
            const date = new Date(isoDate);
            return date.toLocaleDateString('fa-IR').replace(/-/g, '/');
        }

        return `شماره قطعه: ${data.F96} , ` +
            `نام محلی: ${data.F153}, ` +
            `موقعیت توپوگرافی: ${data.F70}, ` +
            `شمالا: ${data.F64}, ` +
            `جنوبا: ${data.F65}, ` +
            `شرقا: ${data.F66}, ` +
            `غربا: ${data.F67}, ` +
            `واریته غالب: ${data.F77}, ` +
            `درصد واریته غالب: ${data.F78}, ` +
            `سایر واریته‌ها: ${data.F76}, ` +
            `نوع پایه: ${rootStockTypeMap[data.F72] || data.F72}, ` +
            `تناوب بازدهی: ${alternateBearingMap[data.F69] || data.F69}, ` +
            `نوع باغ: ${orchardTypeMap[data.F74] || data.F74}, ` +
            `نوع مالکیت: ${ownershipMap[data.F75] || data.F75}, ` +
            `سال احداث:${data.F86},` +
            `میانگین تولید در سال آور: ${data.F88},` +
            `میانگین تولید در سال نا آور: ${data.F87},` +
            `تعداد اصله در هکتار: ${data.F83},` +
            `سیستم آبیاری: ${irrigationSystemFruitCropsMap[data.F73]}, ` +
            `دبی آب: ${data.F80},` +
            `دور آبیاری: ${data.F95},` +
            `تاریخ شروع گلدهی: ${toJalali(data.F90)},` +
            `تاریخ پایان گلدهی: ${toJalali(data.F91)},` +
            `تاریخ شروع برداشت: ${toJalali(data.F93)},` +
            `تاریخ پایان برداشت: ${toJalali(data.F94)},`
    }
    const onSubmit = async (data: FormData) => {
        if (data.F90) {
            data.F90 = shamsiToMiladi(data.F90) + "T00:00:00"
        }
        if (data.F91) {
            data.F91 = shamsiToMiladi(data.F91) + "T00:00:00"
        }
        if (data.F93) {
            data.F93 = shamsiToMiladi(data.F93) + "T00:00:00"
        }
        if (data.F94) {
            data.F94 = shamsiToMiladi(data.F94) + "T00:00:00"
        }
        setActionLoading(true)
        let arr = [...policyList]
        let prevRecord;
        if (rawExtraInfo) {
            prevRecord = arr.find(el => el.policyItemId === Number(policyItemId));
        }
        else if (newExtraInfo) {
            prevRecord = arr.find(el => el.virtualId === virtualId);
        }

        console.log("prevRecord", prevRecord)
        const newId = nanoid()
        const params: PolicyItem = {
            actual: prevRecord?.actual,
            edited: true,
            errorDesc: null,
            token: token,
            extraInfo: generateExtraInfo(data),
            featureId: prevRecord?.featureId,
            id: null,
            virtualId: newId,
            insured: prevRecord?.insured,
            newExtraInfo: `${JSON.stringify(removeKeys(data, "newInsured", "reason"))}`,
            newInsured: data.newInsured,
            note: prevRecord?.note,
            policyItemId: null,
            property01: prevRecord?.property01,
            property02: prevRecord?.property02,
            property03: prevRecord?.property03,
            property04: prevRecord?.property04,
            rawExtraInfo: null,
            reason: data.reason,
            subjectItemId: Number(subjectItemId),
            subjectNotExist: false,
            tag: null,
            wkt: newExtraInfo ? prevRecord?.wkt : null,
        }
        console.log('params', params)
        console.log('prevRecord', prevRecord)
        if (rawExtraInfo) {
            let currentRecord = currentReview;
            arr.push(params)
            if (currentRecord) {
                currentRecord.token = token
                currentRecord.edited = true;
                currentRecord.locateReviews.policy.policyItems = arr
                console.log("currentRecord", currentRecord)
            }
            ///update record
            const db = await initOfflineDb();
            const task = await updateRecordInDb(db, STORES.Reviews, currentRecord);
            console.log(task);
            navigation(-1)
        }
        else if (newExtraInfo) {

            let currentRecord = currentReview;
            let recordIndex = arr.findIndex(el => el.virtualId === virtualId)
            arr[recordIndex] = params
            if (currentRecord) {
                currentRecord.token = token
                currentRecord.edited = true;
                currentRecord.locateReviews.policy.policyItems = arr
                console.log("currentRecord", currentRecord)
            }
            const db = await initOfflineDb();
            const task = await updateRecordInDb(db, STORES.Reviews, currentRecord);
            console.log(task);
            navigation(-1)
            /* currentRecord?.locateReviews.policy.policyItems */
        }



    };
    return {
        isOpenDtl, isOpenDtl1, setIsOpenDtl, setIsOpenDtl1, isInfoModalOpen, setIsInfoModalOpen, ownerShipsOptions,
        waterResourceOptions,
        irrigationSystemOptions,
        actionLoading,
        onSubmit,
        control,
        handleSubmit,
        errors
    }
}
export default useLandDivision