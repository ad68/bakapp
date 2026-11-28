import FormField from "@/components/kit/FormField";
import useAddTicketModal from "./useAddTicketModal";
import { Controller } from "react-hook-form";

import CustomTextArea from "@/components/kit/CustomTextArea";
import CustomButton from "@/components/kit/CustomButton";
import { Undo2Icon } from "lucide-react";
import CustomSelect from "@/components/kit/CustomSelect";
import CustomInputFile from "@/components/kit/CustomInputFile";
import CustomTextBox from "@/components/kit/CustomTextBox";

export default function Index({ onClose, getTickets }: any) {
    const { errors, handleSubmit, onSubmit, control, departmentList, departmentLoading, actionLoading } = useAddTicketModal({ onClose, getTickets })
    return <>

        <form onSubmit={handleSubmit(onSubmit)} className=' p-4'>
            <FormField isError={errors.departmentId} errorMessage={errors?.departmentId?.message} title="بخش مربوطه">
                <Controller
                    name="departmentId"
                    control={control}
                    render={({ field }) => (
                        <CustomSelect loading={departmentLoading} options={departmentList} className="w-full" value={field.value} onChange={(value) => field.onChange(value)} />
                    )}
                />

            </FormField>
            <FormField isError={errors.ticketSubject} errorMessage={errors?.ticketSubject?.message} title="موضوع پیام">
                <Controller
                    name="ticketSubject"
                    control={control}
                    render={({ field }) => (
                        <CustomTextBox value={field.value} placeholder={"موضوع پیام را وارد کنید"} className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />
            </FormField>
            <FormField isError={errors.initialMessage} errorMessage={errors?.initialMessage?.message} title="متن پیام">
                <Controller
                    name="initialMessage"
                    control={control}
                    render={({ field }) => (
                        <CustomTextArea value={field.value} placeholder={"متن پیام را وارد کنید"} className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />
            </FormField>

            <FormField isError={errors.file} errorMessage={errors?.file?.message} title="فایل">
                <Controller
                    name="file"
                    control={control}
                    render={({ field }) => (
                        <CustomInputFile value={field.value} className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />
            </FormField>
            <section className="flex sticky bg-white bottom-0 gap-2 mt-4 border-t py-3 justify-end w-full">
                <CustomButton onClick={onClose} variant="outlined" type="button" round>
                    <span>بازگشت</span>
                    <Undo2Icon className="w-[20px]" />
                </CustomButton>
                <CustomButton loading={actionLoading} type="submit" round>
                    <span>تایید</span>
                </CustomButton>
            </section>
        </form>

    </>
}
