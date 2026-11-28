import CustomButton from "@/components/kit/CustomButton";
import CustomTextArea from "@/components/kit/CustomTextArea";
import FormField from "@/components/kit/FormField";
import { Controller } from "react-hook-form";
import useWrongAddress from "./useWrongAddress";
import CustomSelect from "@/components/kit/CustomSelect";
import CustomTextBox from "@/components/kit/CustomTextBox";

export default function Index() {
    const {
        control, errors,
        handleSubmit,
        onSubmit,
        provinceOptions,
        countyOptions,
        districtOptions,
        districtsFetching,
        wrongAddressIsPending,
        ruralDistrictOptions,
        placesOptions,
        placesFetching } = useWrongAddress()
    return <>
        <form onSubmit={handleSubmit(onSubmit)} className="m-auto max-5xl relative">
            <FormField isError={errors.postalCode} errorMessage={errors?.postalCode?.message} title="کد پستی">
                <Controller
                    name="postalCode"
                    control={control}
                    render={({ field }) => (
                        <CustomTextBox value={field.value} placeholder="کد پستی را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />
            </FormField>
            <FormField isError={errors.provinceId} errorMessage={errors?.provinceId?.message} title="استان">
                <Controller
                    name="provinceId"
                    control={control}
                    render={({ field }) => (
                        <CustomSelect disabled options={provinceOptions} value={field.value} className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />
            </FormField>
            <FormField isError={errors.countyId} errorMessage={errors?.countyId?.message} title="شهرستان">
                <Controller
                    name="countyId"
                    control={control}
                    render={({ field }) => (
                        <CustomSelect disabled options={countyOptions} value={field.value} className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />
            </FormField>
            <FormField isError={errors.districtId} errorMessage={errors?.districtId?.message} title="بخش">
                <Controller
                    name="districtId"
                    control={control}
                    render={({ field }) => (
                        <CustomSelect disabled loading={districtsFetching} options={districtOptions} value={field.value} className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />
            </FormField>
            <FormField isError={errors.ruralDistrictId} errorMessage={errors?.ruralDistrictId?.message} title="دهستان">
                <Controller
                    name="ruralDistrictId"
                    control={control}
                    render={({ field }) => (
                        <CustomSelect disabled options={ruralDistrictOptions} value={field.value} className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />
            </FormField>
            <FormField isError={errors.placeId} errorMessage={errors?.placeId?.message} title="آبادی یا شهر">
                <Controller
                    name="placeId"
                    control={control}
                    render={({ field }) => (
                        <CustomSelect loading={placesFetching} options={placesOptions} value={field.value} className="w-full" onChange={(value) => field.onChange(value)} />
                    )}
                />
            </FormField>
            <FormField isError={errors.address} errorMessage={errors?.address?.message} title="آدرس">
                <Controller
                    name="address"
                    control={control}
                    render={({ field }) => (
                        <CustomTextArea value={field.value} placeholder="آدرس را وارد کنید" className="w-full" onChange={(value) => field.onChange(value)} />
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

                <CustomButton type="submit" loading={wrongAddressIsPending} round>
                    <span>ثبت</span>
                </CustomButton>
            </section>
        </form>
    </>
}
