import { JSONStringToObject } from '@/utils/global'
import { useSearchParams } from 'react-router-dom'
const useLandDivision = () => {
    const [searchParams] = useSearchParams()
    const rawExtraInfo = searchParams.get("rawExtraInfo")
    const formId = searchParams.get("formId")

    const rowExtraInfoObj = rawExtraInfo && JSONStringToObject(rawExtraInfo)

    return {
        rowExtraInfoObj,
        formId
    }
}
export default useLandDivision
