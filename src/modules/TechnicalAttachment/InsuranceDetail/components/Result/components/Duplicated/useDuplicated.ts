import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from 'react-hook-form';
import { useSearchParams } from "react-router-dom"
import { isDev } from "@/config/env";
import { useAxiosWithToken } from "@/hooks";
import { toastSuccess } from "@/components/kit/toast";
import { useState } from "react";
import { validationMessages } from "@/constants/validationMessages";

export const schema = z.object({
    note: z
        .string().optional(),
    otherPolicyId:
        z.string({ required_error: validationMessages.required })

});

export type FormSchemaType = z.infer<typeof schema>
const useLocateResult = () => {
    const [searchParams] = useSearchParams()
    const reviewId = searchParams.get("reviewId")
    const subjectId = searchParams.get("subjectId")
    const [actionLoading, setActionLoading] = useState(false)
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormSchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            note: "",
            otherPolicyId: ""
        }
    });
    const onSubmit = (data: FormSchemaType) => {
        let params = {
            reviewId: reviewId,
            subjectId: subjectId,
            otherPolicyId: data.otherPolicyId,
            note: data.note,
            isTest: isDev,
        }
        setActionLoading(true)
        useAxiosWithToken.post("/sabka/technical/annex/locate/result/duplicated", params).then(() => {
            toastSuccess("عملیات با موفقیت انجام شد")
        }).finally(() => setActionLoading(false))
    }

    return {
        control,
        handleSubmit,
        errors,
        onSubmit,
        actionLoading
    }
}
export default useLocateResult


