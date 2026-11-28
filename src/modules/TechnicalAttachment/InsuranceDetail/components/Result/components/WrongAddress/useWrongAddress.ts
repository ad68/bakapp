import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from 'react-hook-form';
import { useSearchParams } from "react-router-dom"
import { isDev } from "@/config/env";
import { useEffect, useMemo } from "react";
import { validationMessages } from "@/constants/validationMessages";
import useFetchProvinceQuery from "./hooks/queries/useFetchProvinceQuery";
import { toDropDownList } from "@/utils/global";
import useFetchCountyQuery from "./hooks/queries/useFetchCountyQuery";
import useFetchDistrictsQuery from "./hooks/queries/useFetchDistrictsQuery";
import useFetchRuralDistrictsQuery from "./hooks/queries/useFetchRuralDistrictsQuery";
import useFetchPlacesQuery from "./hooks/queries/useFetchPlacesQuery";
import useFetchCurrentLocationQuery from "./hooks/queries/useFetchCurrentLocationQuery";
import useWrongAddressMutation from "./hooks/mutations/useWrongAddressMutation";
import { toastSuccess } from "@/components/kit/toast";
import { POSTAL_CODE } from "@/constants/regex";
export const schema = z.object({
    postalCode: z.string({ required_error: validationMessages.required, invalid_type_error: validationMessages.required }).regex(POSTAL_CODE, "کد پستی را به درستی وارد کنید"),
    address: z.string({ required_error: validationMessages.required }).nonempty({ message: validationMessages.required }),
    provinceId: z.number({ required_error: validationMessages.required, invalid_type_error: validationMessages.required }),
    countyId: z.number({ required_error: validationMessages.required, invalid_type_error: validationMessages.required }),
    districtId: z.number({ required_error: validationMessages.required, invalid_type_error: validationMessages.required }),
    placeId: z.number({ required_error: validationMessages.required, invalid_type_error: validationMessages.required }),
    ruralDistrictId: z.number({ required_error: validationMessages.required, invalid_type_error: validationMessages.required }),
    note: z
        .string().optional(),
});
export type FormSchemaType = z.infer<typeof schema>
const useReturnToAgency = () => {
    const {
        control,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm<FormSchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            note: "",
        }
    });
    const provinceId = watch("provinceId")
    const countyId = watch("countyId")
    const districtId = watch("districtId")
    const ruralDistrictId = watch("ruralDistrictId")
    const [searchParams] = useSearchParams()
    const reviewId = searchParams.get("reviewId")
    const subjectId = searchParams.get("subjectId")
    const { data: provinceData, isFetching: provinceFetching } = useFetchProvinceQuery()
    const { data: countyData, isFetching: countyFetching } = useFetchCountyQuery({ provinceId })
    const { data: districtsData, isFetching: districtsFetching } = useFetchDistrictsQuery({ provinceId, countyId })
    const { data: ruralDistrictData, isFetching: ruralDistrictFetching } = useFetchRuralDistrictsQuery({ provinceId, countyId, districtId })
    const { data: placesData, isFetching: placesFetching } = useFetchPlacesQuery({ provinceId, countyId, districtId, ruralDistrictId })
    const { data: currentLocationData, isFetching: currentLocationFetching } = useFetchCurrentLocationQuery({ reviewId, subjectId })
    const { mutate: wrongAddressMutate, isPending: wrongAddressIsPending, isSuccess: wrongAddressIsSuccess } = useWrongAddressMutation();
    useEffect(() => {
        reset({
            postalCode: currentLocationData?.postalCode,
            provinceId: currentLocationData?.provinceId,
            countyId: currentLocationData?.countyId,
            districtId: currentLocationData?.districtId,
            ruralDistrictId: currentLocationData?.ruralDistrictId,
            placeId: currentLocationData?.placeId,
            address: currentLocationData?.address,
        })
    }, [currentLocationData])
    const provinceOptions = useMemo(() => {
        if (!provinceData) return []
        return toDropDownList({ list: provinceData, label: "title", value: "id" })
    }, [provinceData])
    const countyOptions = useMemo(() => {
        if (!countyData) return []
        return toDropDownList({ list: countyData, label: "title", value: "id" })
    }, [countyData])
    const districtOptions = useMemo(() => {
        if (!districtsData) return []
        return toDropDownList({ list: districtsData, label: "title", value: "id" })
    }, [districtsData])
    const ruralDistrictOptions = useMemo(() => {
        if (!ruralDistrictData) return []
        return toDropDownList({ list: ruralDistrictData, label: "title", value: "id" })
    }, [ruralDistrictData])
    const placesOptions = useMemo(() => {
        if (!placesData) return []
        return toDropDownList({ list: placesData, label: "title", value: "id" })
    }, [placesData])
    const onSubmit = (data: FormSchemaType) => {
        let params = {
            reviewId: reviewId,
            subjectId: subjectId,
            note: data?.note,
            postalCode: data.postalCode,
            placeId: data.placeId,
            address: data.address,
            isTest: isDev,
        }
        wrongAddressMutate(params)
    }
    useEffect(() => {
        if (wrongAddressIsSuccess) {
            toastSuccess("عملیات با موفقیت انجام شد")
        }
    }, [wrongAddressIsSuccess])
    return {
        control,
        handleSubmit,
        errors,
        onSubmit,
        provinceOptions,
        countyOptions,
        provinceFetching,
        countyFetching,
        districtOptions,
        districtsFetching,
        ruralDistrictOptions,
        ruralDistrictFetching,
        placesOptions,
        placesFetching,
        currentLocationFetching,
        wrongAddressIsPending
    }
}
export default useReturnToAgency




