import { useState } from 'react'

import { useAxios } from '@/hooks'

import { MOBILE } from '@/constants/regex';
import { toastError } from '@/components/kit/toast';
import type { loginMode } from '../types';

const useLogin = () => {
    const [loginMode, setLoginMode] = useState<loginMode>("requestActiveCode")
    const [mobileNumber, setMobileNumber] = useState<string>("")
    const [actionLoading, setActionLoading] = useState(false)
    const requestActiveCode = () => {
        let params = { mobileNumber: mobileNumber }
        if (MOBILE.test(mobileNumber)) {
            setActionLoading(true)
            /*   useAxios.post("https://api.sabka.ir/bakapp/api/notification/v1/send-otp", params).then(res => { */
            useAxios.post("/notification/v1/send-otp/confirm", params).then(() => {
                setLoginMode("login")
                setActionLoading(false)

            }).catch(err => {
                setActionLoading(false)
                console.log('log', err)
                if (err.status === 403) {
                    toastError("شما مجوز ورود به سامانه را ندارید")
                }
            })
        } else {
            toastError("موبایل را به درستی وارد کنید")
        }
    }
    const goToRequestACtiveCode = () => {
        setLoginMode("requestActiveCode")
    }
    return {
        loginMode,
        setLoginMode,
        requestActiveCode,
        setMobileNumber,
        mobileNumber,
        goToRequestACtiveCode,
        actionLoading
    }
}
export default useLogin