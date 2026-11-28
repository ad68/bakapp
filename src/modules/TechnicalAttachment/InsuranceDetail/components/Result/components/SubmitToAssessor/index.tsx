import CustomButton from "@/components/kit/CustomButton";
import CustomTextArea from "@/components/kit/CustomTextArea";
import FormField from "@/components/kit/FormField";
import { Controller } from "react-hook-form";
import useSubmitToAssessor from "./useSubmitToAssessor";
import CustomSelect from "@/components/kit/CustomSelect";

export default function Index() {
    const { control, errors, handleSubmit, onSubmit, actionLoading, assessorAssistantOptions, assessorAssistantLoading } = useSubmitToAssessor()
    return <>
        <form onSubmit={handleSubmit(onSubmit)} className="m-auto max-5xl relative">
            <FormField isError={errors.assessorAssistantId} errorMessage={errors?.assessorAssistantId?.message} title="کمک ارزیاب">
                <Controller
                    name="assessorAssistantId"
                    control={control}
                    render={({ field }) => (
                        <CustomSelect loading={assessorAssistantLoading} options={assessorAssistantOptions} value={field.value} className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />

            </FormField>
            <FormField isError={errors.note} errorMessage={errors?.note?.message} title="ملاحظات">
                <Controller
                    name="note"
                    control={control}
                    render={({ field }) => (
                        <CustomTextArea value={field.value} placeholder="ملاحظات را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />

            </FormField>
            <section className="flex sticky bg-white bottom-0 gap-2 mt-4 border-t py-3 justify-end w-full">

                <CustomButton loading={actionLoading} round>
                    <span>ثبت</span>
                </CustomButton>
            </section>
        </form>
    </>
}
