import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from 'react-hook-form';
import { useSearchParams } from "react-router-dom"
import { isDev } from "@/config/env";
import { useAxiosWithToken } from "@/hooks";
import { toastSuccess } from "@/components/kit/toast";
import { useEffect, useMemo, useState } from "react";
import { toDropDownList } from "@/utils/global";
import { validationMessages } from "@/constants/validationMessages";

export const schema = z.object({
    assessorAssistantId: z
        .number({ required_error: validationMessages.required, invalid_type_error: validationMessages.required }),
    note: z
        .string().optional(),


});

export type FormSchemaType = z.infer<typeof schema>
const useSubmitToAssessor = () => {
    const [searchParams] = useSearchParams()
    const reviewId = searchParams.get("reviewId")
    const subjectId = searchParams.get("subjectId")
    const [actionLoading, setActionLoading] = useState(false)
    const [assessorAssistantData, setAssessorAssistantDate] = useState([])
    const [assessorAssistantLoading, setAssessorAssistantLoading] = useState(false)
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormSchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            assessorAssistantId: undefined,
            note: "",
        }
    });
    const getAssessorAssistants = () => {
        setAssessorAssistantLoading(true)
        let params = {
            reviewId: reviewId,
            subjectId: subjectId
        }
        useAxiosWithToken.post("/sabka/technical/annex/locate/result/get-assessor-assistants", params).then((res: any) => {
            setAssessorAssistantDate(res.data)
        }).catch().finally(() => {
            setAssessorAssistantLoading(false)
        })
    }
    const assessorAssistantOptions = useMemo(() => {
        if (!assessorAssistantData) return []
        return toDropDownList({ list: assessorAssistantData, label: "fullName", value: "userId" })
    }, [assessorAssistantData])
    useEffect(() => {
        getAssessorAssistants()
    }, [])
    const onSubmit = (data: FormSchemaType) => {
        console.log('data', data)
        let params = {
            reviewId: reviewId,
            subjectId: subjectId,
            assessorAssistantId: data?.assessorAssistantId,
            note: data?.note,
            isTest: isDev,
        }
        setActionLoading(true)
        useAxiosWithToken.post("/sabka/technical/annex/locate/result/submit-to-assessor-assistant", params).then(() => {
            toastSuccess("عملیات با موفقیت انجام شد")
        }).finally(() => setActionLoading(false))
    }

    return {
        control,
        handleSubmit,
        errors,
        onSubmit,
        actionLoading,
        assessorAssistantOptions,
        assessorAssistantLoading
    }
}
export default useSubmitToAssessor