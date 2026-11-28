
import Crops from './components/forms/Crops'
import FruitCrops from './components/forms/FruitCrops'
import useLandDivision from './useLandDivision'

export default function Index() {
    const { formId } = useLandDivision()
    return <>
        {formId == "15" && <Crops />} {/* زراعی */}
        {formId == "11" && <FruitCrops />} {/* باغی */}
    </>
}



