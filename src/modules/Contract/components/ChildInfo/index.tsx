import CustomTextBox from "@/components/kit/CustomTextBox";
import { Controller } from "react-hook-form";
import FormField from "@/components/kit/FormField";
import CustomButton from "@/components/kit/CustomButton";
import useChildInfo from "./useChildInfo";
import CustomDatepicker from "@/components/kit/CustomDatepicker";
import { Undo2Icon } from "lucide-react";

export default function Index({ setBasicInfo, goToJobStep, basicInfo, setCurrentStep }: any) {
    const { control, errors, handleSubmit, onSubmit } = useChildInfo({ setBasicInfo, goToJobStep, basicInfo })
    return <>
        <section className='m-auto w-full max-w-5xl'>
            <hr />
            <form onSubmit={handleSubmit(onSubmit)} className="m-auto p-4 max-5xl relative">
                <section>
                    <span className="text-primary font-bold">اطلاعات همسر و فرزند</span>
                </section>
                <FormField isError={errors.spouseDateOfBirth} errorMessage={errors?.spouseDateOfBirth?.message} title="تاریخ تولد همسر">
                    <Controller
                        name="spouseDateOfBirth"
                        control={control}
                        render={({ field }) => (
                            <CustomDatepicker value={field.value ? new Date(field.value) : undefined} className="w-full" onChange={(value) => field.onChange((value))} />
                        )}
                    />
                </FormField>
                {basicInfo?.childCount && basicInfo?.childCount >= 1 && <>
                    <FormField isError={errors.fullName1} errorMessage={errors?.fullName1?.message} title="نام و نام خانوادگی فرزند اول">
                        <Controller
                            name="fullName1"
                            control={control}
                            render={({ field }) => (
                                <CustomTextBox value={field.value} placeholder="نام و نام خانوادگی فرزند اول را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                            )}
                        />
                    </FormField>
                    <FormField isError={errors.birthDate1} errorMessage={errors?.birthDate1?.message} title="تاریخ تولد فرزند اول">
                        <Controller
                            name="birthDate1"
                            control={control}
                            render={({ field }) => (
                                <CustomDatepicker value={field.value ? new Date(field.value) : undefined} className="w-full" onChange={(value) => field.onChange((value))} />
                            )}
                        />
                    </FormField>
                </>}
                {basicInfo?.childCount && basicInfo?.childCount >= 2 && <>
                    <FormField isError={errors.fullName2} errorMessage={errors?.fullName2?.message} title="نام و نام خانوادگی فرزند دوم">
                        <Controller
                            name="fullName2"
                            control={control}
                            render={({ field }) => (
                                <CustomTextBox value={field.value} placeholder="نام و نام خانوادگی فرزند دوم را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                            )}
                        />
                    </FormField>
                    <FormField isError={errors.birthDate2} errorMessage={errors?.birthDate2?.message} title="تاریخ تولد فرزند دوم">
                        <Controller
                            name="birthDate2"
                            control={control}
                            render={({ field }) => (
                                <CustomDatepicker value={field.value ? new Date(field.value) : undefined} className="w-full" onChange={(value) => field.onChange((value))} />
                            )}
                        />
                    </FormField>
                </>}
                {basicInfo?.childCount && basicInfo?.childCount >= 3 && <>
                    <FormField isError={errors.fullName3} errorMessage={errors?.fullName3?.message} title="نام و نام خانوادگی فرزند سوم">
                        <Controller
                            name="fullName3"
                            control={control}
                            render={({ field }) => (
                                <CustomTextBox value={field.value} placeholder="نام و نام خانوادگی فرزند سوم را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                            )}
                        />
                    </FormField>
                    <FormField isError={errors.birthDate3} errorMessage={errors?.birthDate3?.message} title="تاریخ تولد فرزند سوم">
                        <Controller
                            name="birthDate3"
                            control={control}
                            render={({ field }) => (
                                <CustomDatepicker value={field.value ? new Date(field.value) : undefined} className="w-full" onChange={(value) => field.onChange((value))} />
                            )}
                        />
                    </FormField>
                </>}
                {basicInfo?.childCount && basicInfo?.childCount >= 4 && <>
                    <FormField isError={errors.fullName4} errorMessage={errors?.fullName4?.message} title="نام و نام خانوادگی فرزند چهارم">
                        <Controller
                            name="fullName4"
                            control={control}
                            render={({ field }) => (
                                <CustomTextBox value={field.value} placeholder="نام و نام خانوادگی فرزند چهارم را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                            )}
                        />
                    </FormField>
                    <FormField isError={errors.birthDate4} errorMessage={errors?.birthDate4?.message} title="تاریخ تولد فرزند چهارم">
                        <Controller
                            name="birthDate4"
                            control={control}
                            render={({ field }) => (
                                <CustomDatepicker value={field.value ? new Date(field.value) : undefined} className="w-full" onChange={(value) => field.onChange((value))} />
                            )}
                        />
                    </FormField>
                </>}
                {basicInfo?.childCount && basicInfo?.childCount >= 5 && <>
                    <FormField isError={errors.fullName5} errorMessage={errors?.fullName5?.message} title="نام و نام خانوادگی فرزند پنجم">
                        <Controller
                            name="fullName5"
                            control={control}
                            render={({ field }) => (
                                <CustomTextBox value={field.value} placeholder="نام و نام خانوادگی فرزند پنجم را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                            )}
                        />
                    </FormField>
                    <FormField isError={errors.birthDate5} errorMessage={errors?.birthDate5?.message} title="تاریخ تولد فرزند پنجم">
                        <Controller
                            name="birthDate5"
                            control={control}
                            render={({ field }) => (
                                <CustomDatepicker value={field.value ? new Date(field.value) : undefined} className="w-full" onChange={(value) => field.onChange((value))} />
                            )}
                        />
                    </FormField>
                </>}


                <section className="flex sticky bg-white bottom-0 gap-2 mt-4 border-t py-3 justify-end w-full">
                    <CustomButton onClick={() => setCurrentStep(1)} variant="outlined" type="button" round>
                        <span>بازگشت</span>
                        <Undo2Icon className="w-[20px]" />
                    </CustomButton>
                    <CustomButton round>
                        <span>مرحله بعد</span>
                    </CustomButton>
                </section>
            </form>

        </section>


    </>
}


