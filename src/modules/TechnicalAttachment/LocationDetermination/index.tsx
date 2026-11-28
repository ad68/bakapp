

import Card from './components/Card'
import Filter from './components/Filter'
import useTechnicalAttachment from './technicalAttachment.biz'
import ListLoader from '@/components/kit/ListLoader'
import NoRecord from '@/components/kit/NoRecord'
import PageTitle from '@/components/kit/PageTitle'

import Pagination from './components/Pagination'
export default function Index() {
    const { data, loading, goToPage, totalPage, currentPage, getList, showSmsModal, isOfflineReviewsChanged } = useTechnicalAttachment()
    return <>
        <PageTitle title='تعیین مکان' backUrl='/technical-attachment' />

        <section className='px-2 max-w-5xl m-auto pb-[80px]'>
            <section className=''>
                <Filter getList={getList} goToPage={goToPage} />
            </section>
            {data.length !== 0 && <Pagination currentPage={currentPage} totalPage={totalPage} setCurrentPage={goToPage} />}
            {loading && <section className='flex justify-center mt-8'><ListLoader /></section>}
            {!loading && <section className='m-auto relative mt-2  max-w-5x'>
                {data?.map((item: any) => (<Card key={item.reviewId} showSmsModal={showSmsModal} isOfflineReviewsChanged={isOfflineReviewsChanged} item={item} />))}
            </section>}
            {data.length !== 0 && <Pagination currentPage={currentPage} totalPage={totalPage} setCurrentPage={goToPage} />}
            {!loading && data.length === 0 && <NoRecord />}
        </section>

    </>
}
