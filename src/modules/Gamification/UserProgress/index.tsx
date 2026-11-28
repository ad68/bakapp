
import { SparkleIcon } from 'lucide-react'
import Card from './components/Card'
import ListLoader from '@/components/kit/ListLoader'
import useUserProgress from './useUserProgress'

export default function Index() {
    const { data, actionLoading } = useUserProgress()
    return <section className='px-[10px]'>
        <div className='mt-5 text-center flex justify-center gap-2 text-xl text-slate-700 font-bold'>
            <SparkleIcon className='text-rose-600' />
            امتیازات شما
            <SparkleIcon className='text-rose-600' />
        </div>
        {actionLoading && <section className='flex justify-center mt-2'>
            <ListLoader />
        </section>}


        <section className="p-2 flex flex-col gap-2 max-w-5xl m-auto">
            {data?.map((item: any, index: number) => (<Card key={index} item={item} />))}
        </section>
    </section>
}
