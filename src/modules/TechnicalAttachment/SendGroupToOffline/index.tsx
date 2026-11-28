import Card from './components/Card'
import Filter from './components/Filter'
import ListLoader from '@/components/kit/ListLoader'
import NoRecord from '@/components/kit/NoRecord'
import PageTitle from '@/components/kit/PageTitle'
import Pagination from './components/Pagination'
import useSendGroupToOffline from './useSendGroupToOffline'
import CustomButton from '@/components/kit/CustomButton'
import { Plus } from 'lucide-react'
export default function Index() {
    const { data, loading, setCurrentPage, totalPage, currentPage, getList, updateFilter, filter, clearFilter, sendAllCaseToOffline, addToOfflineLoading, offlineList } = useSendGroupToOffline()
    return <>
        <PageTitle size='small' title='افرودن گروهی پرونده ها به حالت آفلاین' />
        <section className='pb-[80px] px-2 max-w-5xl m-auto'>
            <section className=''>
                <Filter clearFilter={clearFilter} filter={filter} updateFilter={updateFilter} getList={getList} />
            </section>
            <div className='px-2'>
                <CustomButton loading={addToOfflineLoading} onClick={sendAllCaseToOffline} className='m-auto mt-10 w-full' color='danger'>
                    افزودن تمام پرونده ها به آفلاین
                    <Plus className="w-[18px]" />
                </CustomButton>
            </div>
            <div className="bg-slate-100 py-1 rounded-lg text-center m-2 text-xs">
                <span>تعداد کل پرونده های آفلاین : </span>
                <span className="font-bold text-lg">{offlineList?.length}</span>
            </div>
            {data.length !== 0 && <Pagination currentPage={currentPage} totalPage={totalPage} setCurrentPage={setCurrentPage} />}
            {loading && <section className='flex justify-center mt-8'><ListLoader /></section>}
            {!loading && <section className='m-auto relative mt-2  max-w-5x'>
                {data?.map((item: any, index: any) => (<Card item={item} key={index} />))}
            </section>}
            {data.length !== 0 && <Pagination currentPage={currentPage} totalPage={totalPage} setCurrentPage={setCurrentPage} />}
            {!loading && data.length === 0 && <NoRecord />}
        </section>

    </>
}
