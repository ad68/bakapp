import { JSONStringToObject } from '@/utils/global'
import { useSearchParams } from 'react-router-dom'
const useLandDivision = () => {
    const [searchParams] = useSearchParams()
    const rawExtraInfo = searchParams.get("rawExtraInfo")
    const rowExtraInfoObj = rawExtraInfo && JSONStringToObject(rawExtraInfo)
    const formId = searchParams.get("formId")
    return {
        rowExtraInfoObj,
        formId
    }
}
export default useLandDivision
