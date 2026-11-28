import Header from './components/Header'
import FeatureTiles from './components/FeatureTiles'
import WeatherWidget from './components/WeatherWidget'
import useHome from './useHome'
import ListLoader from '@/components/kit/ListLoader'

export default function Index() {
    const { isFetching } = useHome()
    return <section className="m-auto w-full max-w-xl relative">
        <Header />
        {isFetching && <section className='fixed flex justify-center flex-col gap-2 bg-white items-center w-full h-full z-[20000] top-0 left-0'>
            <img className='w-[150px]' src='/icon-512x512.png' />
            <span>در حال دریافت اطلاعات</span>
            <ListLoader />
        </section>}
        <section className='w-full bg-gradient-to-b mt-[-40px] box-border relative z-50'>
            <WeatherWidget />
            <FeatureTiles />
        </section>
    </section>
}
