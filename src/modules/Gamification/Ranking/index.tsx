import { StarIcon } from 'lucide-react'
import GlobalRanking from './components/GlobalRanking'
import ProvinceRanking from './components/ProvinceRanking'
import ProvinceInCountryRanking from './components/ProvinceInCountryRanking'
import Tabs from './components/Tabs'
import useRanking from './useRanking'
export default function Index() {
    const { activeTab, setActiveTab } = useRanking()
    return <section className='max-w-xl m-auto'>
        <div className='mt-5 text-center flex items-center justify-center gap-2 text-xl text-slate-700 font-bold'>
            <StarIcon className="text-red-500" />
            جدول رده بندی ارزیابان
        </div>
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === 1 && <GlobalRanking />}
        {activeTab === 2 && <ProvinceRanking />}
        {activeTab === 3 && <ProvinceInCountryRanking />}
    </section>
}
