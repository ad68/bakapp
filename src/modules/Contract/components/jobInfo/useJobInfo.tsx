import { toastError, toastSuccess } from "@/components/kit/toast";
import { MOBILE, SHEBA } from "@/constants/regex";
import { validationMessages } from "@/constants/validationMessages";
import { useAxios, useAxiosWithToken } from "@/hooks";
import { useNegotiationStore } from "@/store/negotiationStore";
import { shamsiToMiladi } from "@/utils/global";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
const schema = z.object({
    personCode: z.string({ required_error: validationMessages.required }),
    educationLevel: z.string({ required_error: validationMessages.required }),
    fieldStudy: z.string({ required_error: validationMessages.required }),
    mobile: z.string({ required_error: validationMessages.required }).regex(MOBILE, "شماره موبایل را به درستی وارد کنید"),
    sheba: z.string({ required_error: validationMessages.required }).regex(SHEBA, "شماره شبا باید 24 رقم باشد"),
    /*   activeCode: z.string({ required_error: validationMessages.required }), */
    postalCode: z.string({ required_error: validationMessages.required }),
    address: z.string({ required_error: validationMessages.required }),

});
type FormData = z.infer<typeof schema>;

const useJobInfo = ({ basicInfo, goToOverview }: any) => {
    const { employee } = useNegotiationStore()
    const {
        control,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            educationLevel: employee?.educationType ?? undefined,
            fieldStudy: employee?.fieldStudy ?? undefined,
            personCode: employee?.personnelCode ?? undefined,
            postalCode: employee?.postalCode ?? undefined,
            address: employee?.address ?? undefined,
            mobile: employee?.mobileNumber ?? undefined,
            sheba: employee?.sheba ?? undefined,
        }
    });
    const [resendBtnState, setResendBtnState] = useState(true);
    const [reloadTimerState, setReloadTimerState] = useState(false);
    const [actionLoading, setActionLoading] = useState(false)
    const [activeCodeLoading, setActiveCodeLoading] = useState(false)
    const mobileNumber = watch("mobile")
    const educationLevelOptions = [
        { label: "سیکل", value: "MIDDLE_SCHOOL" },
        { label: "دیپلم", value: "HIGH_SCHOOL_DIPLOMA" },
        { label: "فوق دیپلم", value: "ASSOCIATE" },
        { label: "کارشناسی", value: "BACHELOR" },
        { label: "کارشناسی ارشد", value: "MASTER" },
        { label: "دکترا", value: "PhD" },
    ]
    const requestActiveCode = () => {
        setActiveCodeLoading(true)
        let params = { mobileNumber: mobileNumber }
        useAxios.post("/notification/v1/send-otp/confirm", params).then(() => {
            reloadTimer()
        }).finally(() => { setActiveCodeLoading(false) })
    }
    const onSubmit = async (data: FormData) => {
        setActionLoading(true)
        let params = {
            firstName: basicInfo.fName,
            lastName: basicInfo.lName,
            fatherName: basicInfo.fatherName,
            birthDate: (shamsiToMiladi(basicInfo.birthDate) + "T00:00:00"),
            birthPlace: basicInfo.birthPlace,
            placeOfIssue: basicInfo.placeOfIssue,
            nationalId: basicInfo.nationalId,
            gender: basicInfo.gender,
            militaryStatus: basicInfo.militaryStatus,
            maritalStatus: basicInfo.wedding,
            numberChildren: basicInfo.childCount,
            educationType: data.educationLevel,
            fieldStudy: data.fieldStudy,
            personnelCode: data.personCode,
            postalCode: data.postalCode,
            address: data.address,
            mobileNumber: data.mobile,
            sheba: data.sheba,
            firstChildName: basicInfo.fullName1,
            secondChildName: basicInfo.fullName2,
            thirdChildName: basicInfo.fullName3,
            fourthChildName: basicInfo.fullName4,
            fifthChildName: basicInfo.fullName5,
            firstChildDob: basicInfo.birthDate1 ? (shamsiToMiladi(basicInfo.birthDate1) + "T00:00:00") : undefined,
            secondChildDob: basicInfo.birthDate2 ? (shamsiToMiladi(basicInfo.birthDate2) + "T00:00:00") : undefined,
            thirdChildDob: basicInfo.birthDate3 ? (shamsiToMiladi(basicInfo.birthDate3) + "T00:00:00") : undefined,
            fourthChildDob: basicInfo.birthDate4 ? (shamsiToMiladi(basicInfo.birthDate4) + "T00:00:00") : undefined,
            fifthChildDob: basicInfo.birthDate5 ? (shamsiToMiladi(basicInfo.birthDate5) + "T00:00:00") : undefined,
            spouseDateOfBirth: basicInfo.spouseDateOfBirth ? (shamsiToMiladi(basicInfo.spouseDateOfBirth) + "T00:00:00") : undefined,
            residentialStatus: basicInfo.residentialStatus,
        }

        useAxiosWithToken.post("/sabka/personal-info/edit-by-user", params).then(() => {
            goToOverview()
            toastSuccess("اطلاعات با موفقیت ثبت شد")
        }).finally(() => setActionLoading(false))
    };
    const reloadTimer = () => {
        if (mobileNumber) {
            if (MOBILE.test(mobileNumber)) {
                setResendBtnState(false);
                setReloadTimerState(!reloadTimer);
                /*   requestActiveCode() */
            }
            else {
                toastError("شماره موبایل را به درستی وارد کنید")
            }
        }
        else {
            toastError("شماره موبایل الزامی است")
        }


    };
    return {
        actionLoading,
        onSubmit,
        control,
        handleSubmit,
        errors,
        resendBtnState,
        reloadTimerState,
        setResendBtnState,
        reloadTimer,
        educationLevelOptions,
        requestActiveCode,
        activeCodeLoading
    }
}
export default useJobInfo


