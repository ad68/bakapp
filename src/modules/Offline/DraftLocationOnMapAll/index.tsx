import { useSearchParams } from 'react-router-dom';
import MapBox from './components/MapBox'
import { useAuthStore } from '@/store/authStore';


export default function Index() {
    const [searchParams] = useSearchParams()
    const { userInfo } = useAuthStore()
    const lat = "34.344787"
    const lng = "53.255373"
    /* const featureId = searchParams.get("featureId") */
    const wkt = searchParams.get("wkt")
    return (<>
        {/*{fetchLoading && <div className='fixed flex flex-col gap-2 justify-center items-center top-0 left-0 w-full h-full bg-white z-[1005]' >
            <ListLoader />
            <span className='text-lg text-primary'>لطفا چند لحظه صبر کنید</span>
        </div>} */}
        {wkt !== "null" && <MapBox farmLat={userInfo?.latitude ? userInfo?.latitude : lat} farmLng={userInfo?.latitude ? userInfo?.longitude : lng} defaultPolygon={wkt} />}
        {wkt === "null" && <MapBox farmLat={userInfo?.latitude ? userInfo?.latitude : lat} farmLng={userInfo?.latitude ? userInfo?.longitude : lng} />}

    </>

    )
}
