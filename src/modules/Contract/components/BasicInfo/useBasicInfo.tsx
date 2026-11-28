
import { NATIONAL_CODE } from "@/constants/regex";
import { validationMessages } from "@/constants/validationMessages";
import { useNegotiationStore } from "@/store/negotiationStore";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
const schema = z.object({
    fName: z.string({ required_error: validationMessages.required }),
    lName: z.string({ required_error: validationMessages.required }),
    nationalCode: z.string({ required_error: validationMessages.required }).regex(NATIONAL_CODE, "کد ملی را به درستی وارد کنید"),
    nationalId: z.string({ required_error: validationMessages.required }),
    fatherName: z.string({ required_error: validationMessages.required }),
    birthPlace: z.string({ required_error: validationMessages.required }),
    wedding: z.string({ required_error: validationMessages.required }),
    militaryStatus: z.string().optional(),
    placeOfIssue: z.string({ required_error: validationMessages.required }),
    childCount: z.coerce.number({ invalid_type_error: "این فیلد باید عدد باشد", }).optional(),
    gender: z.string({ required_error: validationMessages.required }),
    residentialStatus: z.string({ required_error: validationMessages.required }),
    birthDate: z.date({ required_error: validationMessages.required }),
}).superRefine((data, ctx) => {
    if (data.gender === "MALE" && (!data.militaryStatus)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["militaryStatus"],
            message: " وضعیت سربازی الزامی است",
        });
    }
    if (data.wedding === "MARRIED" && (data.childCount === undefined || data.childCount === null)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["childCount"],
            message: "تعداد فرزندان الزامی است",
        });
    }
});
type FormData = z.infer<typeof schema>;
const useBasicInfo = ({ setBasicInfo, goToNextStep, goToChildStep }: any) => {
    const { employee } = useNegotiationStore()
    const childCountOption = Array.from({ length: 11 }, (_, i) => {
        const number = (0 + i).toString();
        return {
            label: number,
            value: number,
        };
    });
    const militaryStatusOptions = [
        { label: "پایان خدمت", value: "PAYAN_KHEDMAT" },
        { label: "معاف", value: "MOAF" },
        { label: "در حال خدمت", value: "SARBAZ" },
        { label: "انجام نداده است", value: "NARAFTEH" }
    ]
    const residentialStatusOptions = [
        { label: "مالک", value: "OWNER" },
        { label: "استیجاری", value: "RENTED" },
        { label: "منزل پدری", value: "PARENTAL_HOME" },

    ]
    const {
        control,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: "onSubmit",
        defaultValues: {
            fName: employee?.firstName ? employee?.firstName : undefined,
            lName: employee?.lastName ? employee?.lastName : undefined,
            fatherName: employee?.fatherName ? employee?.fatherName : undefined,
            nationalCode: employee?.nationalCode ? employee?.nationalCode : undefined,
            birthDate: employee?.birthDate ? new Date(employee?.birthDate) : undefined,
            nationalId: employee?.nationalId ? employee?.nationalId : undefined,
            birthPlace: employee?.birthPlace ? employee?.birthPlace : undefined,
            placeOfIssue: employee?.placeOfIssue ? employee?.placeOfIssue : undefined,
            wedding: employee?.maritalStatus ? employee?.maritalStatus : undefined,
            gender: employee?.gender ? employee?.gender : undefined,
            childCount: employee?.numberChildren ?? 0,
            militaryStatus: employee?.militaryStatus ? employee?.militaryStatus : undefined,
            residentialStatus: employee?.residentialStatus ? employee?.residentialStatus : undefined,
        }
    });

    const wedding = watch("wedding")
    const gender = watch("gender")
    const onSubmit = async (data: FormData) => {
        if (data?.wedding === "MARRIED") {
            goToChildStep()
        }
        else {
            goToNextStep()
        }
        setBasicInfo(data)
    };
    useEffect(() => {

        if (wedding === "SINGLE") {
            setValue("childCount", 0)
        }
    }, [wedding])


    return {

        onSubmit,
        control,
        handleSubmit,
        errors,
        wedding,
        childCountOption,
        militaryStatusOptions,
        residentialStatusOptions,
        gender
    }
}
export default useBasicInfo


