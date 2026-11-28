
import Crops from './components/Forms/Crops'
import FruitCrops from './components/Forms/FruitCrops'
import useLandDivision from './landDivision.biz'

export default function Index() {
    const { formId } = useLandDivision()

    return <section className='pb-[60px]'>
        {formId == "15" && <Crops />} {/* زراعی  15*/}
        {formId == "11" && <FruitCrops />} {/* باغی 11*/}
    </section>
}
