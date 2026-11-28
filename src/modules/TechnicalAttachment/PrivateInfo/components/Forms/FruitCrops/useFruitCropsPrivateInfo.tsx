
import { toastSuccess } from "@/components/kit/toast";
import { isDev } from "@/config/env";
import { validationMessages } from "@/constants/validationMessages";
import { useAxiosWithToken } from "@/hooks";
import { convertToJSONStringWithEscapes, JSONStringToObject, shamsiToMiladi } from "@/utils/global";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import { z } from "zod";
const schema = z.object({
    F96: z.coerce.number({ required_error: validationMessages.required, invalid_type_error: "این فیلد باید عدد باشد" }).min(1, validationMessages.minLength(1)), /* شماره قطعه */
    F153: z.string().max(100, validationMessages.maxLength(100)).optional(), /* نام محلی */
    F70: z.string().max(500, validationMessages.maxLength(500)).optional(), /* موقعیت توپوگرافی*/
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
const useFruitCropsPrivateInfo = () => {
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
    const [searchParams] = useSearchParams();
    const reviewId = searchParams.get("reviewId")
    const subjectItemId = searchParams.get("subjectItemId")
    const policyId = searchParams.get("policyId")
    const rawExtraInfo = searchParams.get("rawExtraInfo")
    const subjectId = searchParams.get("subjectId")

    const [actionLoading, setActionLoading] = useState(false)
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
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [rawExtraInfo])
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
        console.log(convertToJSONStringWithEscapes(data))
        setActionLoading(true)
        const params = {
            reviewId: reviewId,
            policyId: policyId,
            subjectItemId: subjectItemId,
            subjectId: subjectId,
            isTest: isDev,
            extraInfo: `${JSON.stringify(data)}`
        }
        useAxiosWithToken.post("/sabka/technical/annex/add/fix-extra-info", params).then(() => {
            toastSuccess("تکمیل مشخصات با موفقیت انجام شد.")
            navigation(-1)
        }).finally(() => { setActionLoading(false) })
    };

    return {
        ownerShipsOptions,
        waterResourceOptions,
        irrigationSystemOptions,
        actionLoading,
        onSubmit,
        control,
        handleSubmit,
        errors
    }

}
export default useFruitCropsPrivateInfo






