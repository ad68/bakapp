import { toastError } from "@/components/kit/toast";
import { useAxiosWithToken } from "@/hooks";

import { useState } from "react";

const useVerifyActiveCode = ({ requestActiveCode, mobileNumber, setContractStep, getContractInfo }: any) => {


    const [resendBtnState, setResendBtnState] = useState(false);
    const [reloadTimerState, setReloadTimerState] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    const [activeCode, setActiveCode] = useState("")
    const login = () => {
        setActionLoading(true)
        let params = { mobileNumber: mobileNumber, otp: activeCode }

        useAxiosWithToken.post("/sabka/personal-info/edit-by-user", params).then(() => {
            setContractStep(2)
            setActionLoading(false)
            getContractInfo()
        }).catch(err => {
            console.log(err)
            setActionLoading(false)
            if (err.status === 406) {
                toastError("نام کاربری یا کلمه عبور اشتباه است")
            }
        })
    }
    const reloadTimer = () => {
        setResendBtnState(false);
        setReloadTimerState(!reloadTimer);
        requestActiveCode()
    };
    return {
        resendBtnState,
        setResendBtnState,
        setReloadTimerState,
        actionLoading,
        setActionLoading,
        activeCode,
        setActiveCode,
        login,
        reloadTimerState,
        reloadTimer
    }
}
export default useVerifyActiveCode