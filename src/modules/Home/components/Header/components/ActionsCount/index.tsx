import useActionCount from './actionCount.biz'
import Item from './components/Item'
export default function Index() {
    const { data, actionLoading } = useActionCount()
    return <section className="grid grid-cols-3 gap-3 justify-between mt-2 px-4">
        <Item loading={actionLoading} title="تعیین مکان" count={data?.countLocateSubjectItemLogs} />
        <Item loading={actionLoading} title="مستندات ارسالی" count={data?.countSubjectFileLogs} />
        <Item loading={actionLoading} title="اطلاعات اختصاصی" count={data?.countFixExtraInfoLogs} />
        <Item loading={actionLoading} title="تقسیم قلم" count={data?.countSpiltSubjectItemLogs} />
        <Item loading={actionLoading} title="نتیجه" count={data?.countLocateResultLogs} />
        <Item loading={actionLoading} title="تعداد ورود" count={data?.countUserAuthLogs} />
    </section>
}
