import { JSONStringToObject } from '@/utils/global'
import { useSearchParams } from 'react-router-dom'
const usePrivateInfo = () => {
    const [searchParams] = useSearchParams()
    const rawExtraInfo = searchParams.get("rawExtraInfo")
    const newExtraInfo = searchParams.get("newExtraInfo")
    const formId = searchParams.get("formId")
    const rowExtraInfoObj = rawExtraInfo ? JSONStringToObject(rawExtraInfo) : newExtraInfo ? JSONStringToObject(newExtraInfo) : null

    return {
        rowExtraInfoObj,
        formId
    }
}
export default usePrivateInfo





