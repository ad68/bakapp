import { CloudIcon } from '@/assets/icons/CloudIcon';
import useWeatherWidget from './weatherWidget.biz';
import { RefreshCcw } from 'lucide-react';
import { getPersianDate } from '@/utils/global';
import ListLoader from '@/components/kit/ListLoader';
import { useOfflineStore } from '@/store/useOfflineStore';



export default function Index() {
    const { weather, refetch, actionLoading, getIconUrl } = useWeatherWidget()
    const { isOnline } = useOfflineStore()
    return <section className='w-full mt-[-100px] relative flex justify-center'>
        <section className={`w-[320px] px-[20px] flex justify-between items-center relative overflow-hidden gap-4 h-[130px] m-auto ${isOnline ? `bg-primary` : "bg-[#c79893]"}  rounded-[10px] shadow-2xl`}>
            {actionLoading && <section className='w-full h-full absolute flex justify-center items-center bg-white top-0 left-0 z-50'>
                <ListLoader />
            </section>}

            <section className="blob2"></section>
            <section className='absolute flex items-center gap-4 top-[10px] '>
                <img src={getIconUrl(weather?.description || "")} alt='' className='w-[60px]' />

                {/*  <img src="/images/home/sun.png" alt='' className='w-[60px]' /> */}
                <section className='flex flex-col'>
                    <span>{Math.trunc(weather.temperature)}°</span>
                    <span className='text-sm'>{weather?.cityName}</span>
                </section>
            </section>
            <section className='absolute flex items-center justify-center w-[140px] text-center gap-4 top-[80px] '>
                <span className=''>{weather?.description}</span>
            </section>
            <section className='absolute left-[6px] top-[15px] w-[145px] '>
                <span className="block text-white">وضعیت هوا</span>
                <span className="block text-white font-light text-[12px]">{getPersianDate()}</span>
            </section>
            <CloudIcon className='w-[150px] bottom-[-74px] absolute left-[-48px]' />
            {isOnline && <button onClick={() => refetch()} className='absolute flex justify-center items-center w-[25px] h-[25px] left-1 top-1 border rounded-full p-1 border-1'>
                <RefreshCcw className='stroke-slate-600 w-[20px]' color='black' />
            </button>}


        </section>

    </section>
}
