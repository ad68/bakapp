
import { SparkleIcon } from 'lucide-react'
import Card from './components/Card'
import useGamificationTargets from './useGamificationTargets'
import ListLoader from '@/components/kit/ListLoader'

export default function Index() {
    const { data, actionLoading } = useGamificationTargets()
    return <>
        <div className='mt-5 text-center flex justify-center gap-2 text-xl text-slate-700 font-bold'>
            <SparkleIcon className='text-purple-600' />
            ماموریت های تو
            <SparkleIcon className='text-purple-600' />
        </div>
        {actionLoading && <section className='flex justify-center'>
            <ListLoader />
        </section>}


        <section className="p-2 flex flex-col gap-2 max-w-5xl m-auto">
            {data?.map((item: any, index: number) => (<Card key={index} item={item} />))}
        </section>
    </>
}
