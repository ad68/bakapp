
import { validationMessages } from "@/constants/validationMessages";
import { useNegotiationStore } from "@/store/negotiationStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
const schema = z.object({
    spouseDateOfBirth: z.date({ required_error: validationMessages.required }),
    fullName1: z.string({ required_error: validationMessages.required }).optional(),
    birthDate1: z.date({ required_error: validationMessages.required }).optional(),
    fullName2: z.string({ required_error: validationMessages.required }).optional(),
    birthDate2: z.date({ required_error: validationMessages.required }).optional(),
    fullName3: z.string({ required_error: validationMessages.required }).optional(),
    birthDate3: z.date({ required_error: validationMessages.required }).optional(),
    fullName4: z.string({ required_error: validationMessages.required }).optional(),
    birthDate4: z.date({ required_error: validationMessages.required }).optional(),
    fullName5: z.string({ required_error: validationMessages.required }).optional(),
    birthDate5: z.date({ required_error: validationMessages.required }).optional(),
})
type FormData = z.infer<typeof schema>;
const useChildInfo = ({ setBasicInfo, goToJobStep, basicInfo }: any) => {
    const { employee } = useNegotiationStore()
    const childCountOption = Array.from({ length: 11 }, (_, i) => {
        const number = (0 + i).toString();
        return {
            label: number,
            value: number,
        };
    });
    const militaryStatusOptions = [
        { label: "پایان خدمت", value: "PAYAN_KHEDMAT" },
        { label: "معاف", value: "MOAF" },
        { label: "در حال خدمت", value: "SARBAZ" },
        { label: "انجام نداده است", value: "NARAFTEH" }
    ]
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: "onSubmit",
        defaultValues: {
            spouseDateOfBirth: undefined,
            fullName1: undefined,
            fullName2: undefined,
            fullName3: undefined,
            fullName4: undefined,
            fullName5: undefined,
            birthDate1: undefined,
            birthDate2: undefined,
            birthDate3: undefined,
            birthDate4: undefined,
            birthDate5: undefined,
        }
    });


    const onSubmit = async (data: FormData) => {

        goToJobStep()
        setBasicInfo({ ...basicInfo, ...data })
    };
    return {
        onSubmit,
        control,
        handleSubmit,
        errors,
        childCountOption,
        militaryStatusOptions, employee
    }
}
export default useChildInfo


