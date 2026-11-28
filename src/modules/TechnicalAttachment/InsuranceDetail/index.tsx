import Tabs from './components/Tabs';
import ItemPlace from './components/ItemPlace'
import Documents from './components/Documents'
import Result from './components/Result'
import useInsuranceDetail from './insuranceDetail.biz';
import PageTitle from '@/components/kit/PageTitle';
import { Link, useLocation, useSearchParams } from 'react-router-dom';

export default function Index() {
    const { activeTab, setActiveTab } = useInsuranceDetail()
    const { search } = useLocation();

    const [searchParams] = useSearchParams()
    const farmerName = searchParams.get("farmerName")
    const policyId = searchParams.get("policyId")
    return <section className='m-auto max-w-5xl'>
        <PageTitle size='small' miniDescription={`بیمه نامه: ${policyId}`} title={`${farmerName}`} />
        {(activeTab === 1 || activeTab === 2) && <section className='mx-2 mt-4'>
            <section className="w-full">
                <Link to={"/technical-attachment/draft-location-list" + search} className="flex w-full px-5 justify-center m-auto border-2 border-slate-500 bg-slate-500  items-center p-1 py-[6px] gap-2  h-auto  text-white rounded-[10px] shadow-[-2px_3px_8px_-3px_black]">
                    <span className="text-sm">
                        ایجاد مکان‌های پیش فرض برای این بیمه نامه
                    </span>
                </Link>
            </section>
        </section>}
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === 1 && <ItemPlace />}
        {activeTab === 2 && <Documents />}
        {activeTab === 3 && <Result />}
    </section>
}
