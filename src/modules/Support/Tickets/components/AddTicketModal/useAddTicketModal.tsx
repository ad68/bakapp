import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from 'react-hook-form';
import { validationMessages } from "@/constants/validationMessages";
import { useAxios } from "@/hooks";
import { useEffect, useState } from "react";
import { toDropDownList } from "@/utils/global";
import { useAuthStore } from "@/store/authStore";
import { toastSuccess } from "@/components/kit/toast";
export const schema = z.object({
    ticketSubject: z
        .string(z.string({ required_error: validationMessages.required }))
        .min(1, { message: validationMessages.required })
        .min(2, { message: validationMessages.minLength(2) }),
    initialMessage: z
        .string(z.string({ required_error: validationMessages.required }))
        .min(1, { message: validationMessages.required })
        .min(2, { message: validationMessages.minLength(2) }),
    departmentId: z.number({ required_error: validationMessages.required, invalid_type_error: validationMessages.required }),
    file: z
        .custom<File>((val) => val instanceof File, {
            message: validationMessages.required,
        })
        .refine((file) => !file || file?.size > 0, { message: validationMessages.required }).optional(),
});
export type FormSchemaType = z.infer<typeof schema>
const useAddTicketModal = ({ onClose, getTickets }: any) => {
    const { token } = useAuthStore()
    const [departmentList, setDepartmentList] = useState<any>([])
    const [departmentLoading, setDepartmentLoading] = useState<any>([])
    const [actionLoading, setActionLoading] = useState(false)
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormSchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            ticketSubject: "",
            initialMessage: "",
            departmentId: undefined,
        }
    });
    const getDepartments = () => {
        setDepartmentLoading(true)
        useAxios.get("/ticket-department/search-with-pagination").then(res => {
            setDepartmentList(toDropDownList({
                list: res.data.elements,
                label: "departmentName",
                value: "id"
            }))
        }).finally(() => {
            setDepartmentLoading(false)
        })
    }

    const onSubmit = (data: FormSchemaType) => {
        setActionLoading(true)
        let formData = new FormData()
        let ticketInputDto = {
            departmentId: data.departmentId,
            ticketSubject: data.ticketSubject,
            initialMessage: data.initialMessage,
            token: token
        }
        formData.append("ticketInputDto", new Blob([JSON.stringify(ticketInputDto)], { type: "application/json" }));
        data.file && formData.append("file", data.file);
        useAxios.post("/sabka/ticket/add", formData).then(() => {
            toastSuccess("تیکت با موفقیت ثبت شد")
            onClose()
            getTickets()
        }).finally()
    }
    useEffect(() => {
        getDepartments()
    }, [])
    return {
        control,
        handleSubmit,
        errors,
        onSubmit,
        departmentList,
        departmentLoading,
        actionLoading
    }
}
export default useAddTicketModal