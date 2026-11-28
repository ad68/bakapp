
import Crops from './components/forms/Crops'
import FruitCrops from './components/forms/FruitCrops'
import usePrivateInfo from './privateInfo.biz'

export default function Index() {
    const { formId } = usePrivateInfo()
    return <>
        {formId == "15" && <Crops />} {/* زراعی */}
        {formId == "11" && <FruitCrops />} {/* باغی */}
    </>
}
