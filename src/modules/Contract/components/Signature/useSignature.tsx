
import { toastError, toastSuccess } from "@/components/kit/toast";
import { useAxios, useAxiosWithToken } from "@/hooks";
import { useAuthStore } from "@/store/authStore";
import { base64ToFile } from "@/utils/global";
import { useEffect, useState } from "react";

const useSignature = ({ goToOverview }: any) => {
    const [isAddSignatureModalOpen, setIsAddSignatureModalOpen] = useState<boolean>(false);
    const [signature, setSignature] = useState<any>()
    const [actionLoading, setActionLoading] = useState(false)
    const [contract, setContract] = useState()
    const [settlement, setSettlement] = useState()
    const [listLoading, setListLoading] = useState(false)
    const { token } = useAuthStore()
    const saveSign = (value: any) => {
        setSignature(value);
        setIsAddSignatureModalOpen(false)
    }
    const finalSave = () => {
        if (signature) {
            setActionLoading(true)
            let formData = new FormData()
            formData.append("token", token ?? "")
            formData.append("digitalSignature", base64ToFile(signature, "signature.png"))
            useAxios.post("/sabka/contract/contract-sign", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            }).then(() => {
                toastSuccess("عملیات با موفقیت انجام شد.")
                goToOverview()
            }).finally(() => { setActionLoading(false) })
        }
        else {
            toastError("لطفا امضا را وارد کنید")
        }

    }
    const getPdf = () => {
        setListLoading(true)
        useAxiosWithToken.post("/sabka/generate/pdf/v2/preview/contract").then(res => {

            if (res.data.visit === true) {
                setContract(res.data.contract)
                if (res.data.settlement) {
                    setSettlement(res.data.settlement)
                }
            }
            else {
                toastError("قرار داد شما در تاریخ 26 فروردین ساعت 16 آماده امضا می باشد.")
                goToOverview()
            }



        }).finally(() => { setListLoading(false) })
    }
    useEffect(() => {
        console.log('signature', signature)
    }, [signature])
    useEffect(() => {
        getPdf()
    }, [])

    return {
        isAddSignatureModalOpen,
        setIsAddSignatureModalOpen,
        saveSign,
        signature,
        contract,
        setContract,
        settlement,
        actionLoading,
        finalSave,
        listLoading
    }
}
export default useSignature