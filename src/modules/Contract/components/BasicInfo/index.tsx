import CustomTextBox from "@/components/kit/CustomTextBox";
import { Controller } from "react-hook-form";
import FormField from "@/components/kit/FormField";
import CustomButton from "@/components/kit/CustomButton";
import useBasicInfo from "./useBasicInfo";
import CustomDatepicker from "@/components/kit/CustomDatepicker";
import CustomSelect from "@/components/kit/CustomSelect";
import { cn } from "@/lib/utils";
import { Undo2Icon } from "lucide-react";
export default function Index({ goToNextStep, setBasicInfo, goToChildStep, goToOverview }: any) {
    const { control, errors, handleSubmit, onSubmit, wedding, militaryStatusOptions, residentialStatusOptions, gender } = useBasicInfo({ setBasicInfo, goToNextStep, goToChildStep })
    return <>
        <section className='m-auto w-full max-w-5xl'>
            <hr />
            <form onSubmit={handleSubmit(onSubmit)} className="m-auto p-4 max-5xl relative">
                <section>
                    <span className="text-primary font-bold">اطلاعات اصلی</span>
                </section>

                <FormField isError={errors.fName} errorMessage={errors?.fName?.message} title="نام">
                    <Controller
                        name="fName"
                        control={control}
                        render={({ field }) => (
                            <CustomTextBox value={field.value} placeholder="نام خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.lName} errorMessage={errors?.lName?.message} title="نام خانوادگی">
                    <Controller
                        name="lName"
                        control={control}
                        render={({ field }) => (
                            <CustomTextBox value={field.value} placeholder="نام خانوادگی خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.fatherName} errorMessage={errors?.fatherName?.message} title="نام پدر">
                    <Controller
                        name="fatherName"
                        control={control}
                        render={({ field }) => (
                            <CustomTextBox value={field.value} placeholder="نام پدر خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.nationalCode} errorMessage={errors?.nationalCode?.message} title="کد ملی">
                    <Controller
                        name="nationalCode"
                        control={control}
                        render={({ field }) => (
                            <CustomTextBox disabled={true} value={field.value} placeholder="کد ملی خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.nationalId} errorMessage={errors?.nationalId?.message} title="شماره شناسنامه">
                    <Controller
                        name="nationalId"
                        control={control}
                        render={({ field }) => (
                            <CustomTextBox value={field.value} placeholder="شماره شناسنامه خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.birthDate} errorMessage={errors?.birthDate?.message} title="تاریخ تولد">
                    <Controller
                        name="birthDate"
                        control={control}
                        render={({ field }) => (
                            <CustomDatepicker value={new Date(field.value)} className="w-full" onChange={(value) => field.onChange((value))} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.birthPlace} errorMessage={errors?.birthPlace?.message} title="محل تولد">
                    <Controller
                        name="birthPlace"
                        control={control}
                        render={({ field }) => (
                            <CustomTextBox value={field.value} placeholder="محل تولد خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.placeOfIssue} errorMessage={errors?.placeOfIssue?.message} title="محل صدور شناسنامه">
                    <Controller
                        name="placeOfIssue"
                        control={control}
                        render={({ field }) => (
                            <CustomTextBox value={field.value} placeholder="محل تولد خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>

                <FormField isError={errors.wedding} errorMessage={errors?.wedding?.message} title="وضعیت تاهل">
                    <Controller
                        name="wedding"
                        control={control}
                        render={({ field }) => (
                            <CustomSelect options={[{ value: "SINGLE", label: "مجرد" }, { value: "MARRIED", label: "متاهل" }]} value={field.value} onChange={field.onChange} />
                        )}
                    />
                </FormField>
                <div className={cn(wedding === "MARRIED" ? "block" : "hidden")}>
                    <FormField isError={errors.childCount} errorMessage={errors?.childCount?.message} title="تعداد فرزندان">
                        <Controller
                            name="childCount"
                            control={control}
                            render={({ field }) => (
                                <CustomTextBox value={field.value} placeholder="تعداد فرزندان خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                            )}
                        />
                    </FormField>
                </div>

                <FormField isError={errors.gender} errorMessage={errors?.gender?.message} title="جنسیت">
                    <Controller
                        name="gender"
                        control={control}
                        render={({ field }) => (
                            <CustomSelect options={[{ value: "MALE", label: "مرد" }, { value: "FEMALE", label: "زن" }]} value={field.value} onChange={field.onChange} />
                        )}
                    />
                </FormField>
                <div className={cn(gender === "MALE" ? "block" : "hidden")}>
                    <FormField isError={errors.militaryStatus} errorMessage={errors?.militaryStatus?.message} title="وضعیت سربازی">
                        <Controller
                            name="militaryStatus"
                            control={control}
                            render={({ field }) => (
                                <CustomSelect options={militaryStatusOptions} value={field.value} onChange={field.onChange} />
                            )}
                        />
                    </FormField>
                </div>

                <FormField isError={errors.residentialStatus} errorMessage={errors?.residentialStatus?.message} title="وضعیت محل سکونت">
                    <Controller
                        name="residentialStatus"
                        control={control}
                        render={({ field }) => (
                            <CustomSelect options={residentialStatusOptions} value={field.value} onChange={field.onChange} />
                        )}
                    />
                </FormField>

                {/*<FormField isError={errors.reason} errorMessage={errors?.reason?.message} title="علت">
                    <Controller
                        name="reason"
                        control={control}
                        render={({ field }) => (
                            <CustomTextArea value={field.value} placeholder="علت را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField> */}
                <section className="flex sticky bg-white bottom-0 gap-2 mt-4 border-t py-3 justify-end w-full">
                    <CustomButton onClick={goToOverview} variant="outlined" type="button" round>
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


