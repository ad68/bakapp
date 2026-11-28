

import Card from './components/Card'
import Filter from './components/Filter'
import ListLoader from '@/components/kit/ListLoader'
import NoRecord from '@/components/kit/NoRecord'
import PageTitle from '@/components/kit/PageTitle'
import SlidingModal from '@/components/kit/SlidingModal'
import SendSms from './components/SendSms'
import Pagination from './components/Pagination'
import useSendGroupSms from './sendGroupSms.biz'
import CustomButton from '@/components/kit/CustomButton'
import { MessageCircleIcon } from 'lucide-react'
import CustomTextBox from '@/components/kit/CustomTextBox'
export default function Index() {
    const {
        data,
        loading,
        setCurrentPage,
        totalPage,
        currentPage,
        getList,
        closeSmsModal,
        showSmsModal,
        smsModalIsOpen,
        allSmsModalIsOpen,
        showAllSmsModal,
        closeAllSmsModal,
        updateFilter,
        filter,
        clearFilter,
        checkBoxHandleChange,
        selectedCase,
        workMobileNumber,
        setWorkMobileNumber,
        saveMobileNumber,
        saveMobileLoading,
        mobileNumberDisabled
    } = useSendGroupSms()
    return <section className='max-w-xl m-auto'>
        <PageTitle title='ارسال پیامک گروهی' />
        <div className='p-5'>
            <div className='text-sm'>شماره موبایل کاری</div>
            <div className='flex gap-2'>
                <CustomTextBox disabled={mobileNumberDisabled} value={workMobileNumber} onChange={setWorkMobileNumber} />

                <CustomButton disabled={mobileNumberDisabled} loading={saveMobileLoading} onClick={saveMobileNumber} color='secondary'>ثبت</CustomButton>
            </div>
        </div>
        <section className='pb-[80px] px-2 max-w-5xl m-auto'>
            <section className=''>
                <Filter clearFilter={clearFilter} filter={filter} updateFilter={updateFilter} getList={getList} />
            </section>
            <div className='flex flex-col gap-2 justify-between mt-8'>
                <CustomButton onClick={showAllSmsModal} className='m-auto w-full'>
                    ارسال پیامک به همه
                    <MessageCircleIcon className="w-[18px]" />
                </CustomButton>
                <CustomButton disabled={selectedCase.length === 0} color='secondary' onClick={showSmsModal} className='m-auto  w-full'>
                    ارسال پیامک به انتخاب شده ها
                    <MessageCircleIcon className="w-[18px]" />
                </CustomButton>
            </div>
            {data.length !== 0 && <Pagination currentPage={currentPage} totalPage={totalPage} setCurrentPage={setCurrentPage} />}
            {loading && <section className='flex justify-center mt-8'><ListLoader /></section>}
            {!loading && <section className='m-auto relative mt-2  max-w-5x'>
                {data?.map((item: any) => (<Card key={item.reviewId} selectedCase={selectedCase} checkBoxHandleChange={checkBoxHandleChange} showSmsModal={showSmsModal} item={item} />))}
            </section>}
            {data.length !== 0 && <Pagination currentPage={currentPage} totalPage={totalPage} setCurrentPage={setCurrentPage} />}
            {!loading && data.length === 0 && <NoRecord />}
        </section>
        <SlidingModal isOpen={smsModalIsOpen}>
            <SendSms closeSmsModal={closeSmsModal} filter={filter} rowData={selectedCase} />
        </SlidingModal>
        <SlidingModal isOpen={allSmsModalIsOpen}>
            <SendSms filter={filter} closeSmsModal={closeAllSmsModal} />
        </SlidingModal>
    </section>
}
