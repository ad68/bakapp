import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from 'react-hook-form';
import { useSearchParams } from "react-router-dom"
import { isDev } from "@/config/env";
import { useAxiosWithToken } from "@/hooks";
import { toastSuccess } from "@/components/kit/toast";
import { useState } from "react";

export const schema = z.object({
    note: z
        .string().optional()
});

export type FormSchemaType = z.infer<typeof schema>
const useMustBeAnnulled = () => {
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
        }
    });
    const onSubmit = (data: FormSchemaType) => {
        let params = {
            reviewId: reviewId,
            subjectId: subjectId,
            note: data?.note,
            isTest: isDev,
        }
        setActionLoading(true)
        useAxiosWithToken.post("/sabka/technical/annex/locate/result/must-be-annulled", params).then(() => {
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
export default useMustBeAnnulled