import CustomTextBox from "@/components/kit/CustomTextBox";
import { Controller } from "react-hook-form";
import FormField from "@/components/kit/FormField";
import CustomButton from "@/components/kit/CustomButton";

import useJobInfo from "./useJobInfo";
import { Undo2Icon } from "lucide-react";
import CustomSelect from "@/components/kit/CustomSelect";
import CustomTextArea from "@/components/kit/CustomTextArea";
export default function Index({ basicInfo, goToOverview, setCurrentStep }: any) {
    const { control, errors, handleSubmit, onSubmit, actionLoading, educationLevelOptions, } = useJobInfo({ basicInfo, goToOverview })
    return <>
        <section className='m-auto w-full max-w-5xl'>
            <hr />
            <form onSubmit={handleSubmit(onSubmit)} className="m-auto p-4 max-5xl relative">
                <section>
                    <span className="text-primary font-bold">سایر اطلاعات</span>
                </section>
                <FormField isError={errors.educationLevel} errorMessage={errors?.educationLevel?.message} title="مدرک تحصیلی">
                    <Controller
                        name="educationLevel"
                        control={control}
                        render={({ field }) => (
                            <CustomSelect options={educationLevelOptions} value={field.value} className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.fieldStudy} errorMessage={errors?.fieldStudy?.message} title="رشته تحصیلی">
                    <Controller
                        name="fieldStudy"
                        control={control}
                        render={({ field }) => (
                            <CustomTextBox value={field.value} placeholder="رشته تحصیلی را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.personCode} errorMessage={errors?.personCode?.message} title="کد پرسنلی">
                    <Controller
                        name="personCode"
                        control={control}
                        render={({ field }) => (
                            <CustomTextBox value={field.value} placeholder="کد پرسنلی را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>


                <FormField isError={errors.postalCode} errorMessage={errors?.postalCode?.message} title="کد پستی">
                    <Controller
                        name="postalCode"
                        control={control}
                        render={({ field }) => (
                            <CustomTextBox value={field.value} placeholder="کدپستی خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.sheba} errorMessage={errors?.sheba?.message} title="شماره شبا (الزاما بانک کشاورزی باشد)">
                    <div className="flex items-center gap-2">
                        <Controller
                            name="sheba"
                            control={control}
                            render={({ field }) => (
                                <CustomTextBox value={field.value} placeholder="شماره شبای خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                            )}
                        />
                        <div>IR</div>
                        <img src="/favicon-32x32.png" className="w-[32px]" />
                    </div>
                </FormField>
                <FormField isError={errors.address} errorMessage={errors?.address?.message} title="آدرس">
                    <Controller
                        name="address"
                        control={control}
                        render={({ field }) => (
                            <CustomTextArea value={field.value} placeholder="آدرس خود را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                        )}
                    />
                </FormField>
                <FormField isError={errors.mobile} errorMessage={errors?.mobile?.message} title="شماره موبایل">
                    <div className="flex gap-2 items-center">
                        <Controller
                            name="mobile"
                            control={control}
                            render={({ field }) => (
                                <CustomTextBox disabled={true} value={field.value} placeholder="شماره موبایل را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                            )}
                        />
                    </div>
                </FormField>
                {/*  <FormField isError={errors.activeCode} errorMessage={errors?.activeCode?.message} title="کد تایید">
                    <div className="flex gap-2 items-center">
                        <Controller
                            name="activeCode"
                            control={control}
                            render={({ field }) => (
                                <CustomTextBox value={field.value} placeholder="کد تایید را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                            )}
                        />
                        <CustomButton loading={activeCodeLoading} disabled={!resendBtnState} type="button" color="secondary" onClick={requestActiveCode}>
                            {!resendBtnState ? <CountDown totalCount={10} reload={true} resendBtnState={false} setResendBtnState={setResendBtnState} /> : "دریافت کد"}
                        </CustomButton>
                    </div>
                </FormField> */}

                <section className="flex sticky bg-white bottom-0 gap-2 mt-4 border-t py-3 justify-end w-full">
                    <CustomButton onClick={() => basicInfo.wedding === "MARRIED" ? setCurrentStep(5) : setCurrentStep(1)} variant="outlined" type="button" round>
                        <span>بازگشت</span>
                        <Undo2Icon className="w-[20px]" />
                    </CustomButton>
                    <CustomButton loading={actionLoading} round>
                        <span>ثبت</span>
                    </CustomButton>
                </section>
            </form>

        </section>


    </>
}


