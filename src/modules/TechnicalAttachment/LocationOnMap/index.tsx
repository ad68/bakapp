import { useSearchParams } from 'react-router-dom';
import MapBox from './components/MapBox'
import { useEffect, useState } from 'react';
import { useAxiosWithToken } from '@/hooks';

import ListLoader from '@/components/kit/ListLoader';
import { useAuthStore } from '@/store/authStore';
export default function Index() {
    const iranLat = "34.344787"
    const iranLng = "53.255373"
    const { userInfo } = useAuthStore()
    const [searchParams] = useSearchParams()
    const farmLat = searchParams.get("lat")
    const farmLng = searchParams.get("lng")
    const featureId = searchParams.get("featureId")
    const subjectId = searchParams.get("subjectId")
    const reviewId = searchParams.get("reviewId")
    const [featureData, setFeatureData] = useState<any>()
    const [fetchLoading, setFetchLoading] = useState<boolean>(false)
    /* useEffect(() => {
        console.log('farmLat', typeof farmLat)
        console.log('farmLng', farmLng)
    }, [farmLat, farmLng]) */
    const getDefaultCord = () => {
        let lat;
        let lng;
        let zoom;
        if (farmLat === "null" || farmLng === "null") {
            if (userInfo?.latitude && userInfo?.longitude) {
                lat = userInfo?.latitude
                lng = userInfo?.longitude,
                    zoom = 14
            }
            else {
                lat = iranLat
                lng = iranLng
                zoom = 5
            }
        }
        else {
            lat = farmLat
            lng = farmLng
            zoom = 16
        }
        return {
            lat,
            lng,
            zoom
        }
    }


    /*    const polygonPoints: L.LatLngTuple[] = [
           [36.247267, 49.976506],
           [36.251126, 49.977858],
           [36.249603, 49.974833],
       ]; */
    const getFeatureInfo = () => {
        setFetchLoading(true)
        const params = {
            reviewId: reviewId,
            subjectId: subjectId,
            featureId: featureId === "null" ? null : featureId
        }
        useAxiosWithToken.post("/sabka/technical/annex/get/feature", params).then(res => {
            setFeatureData(res.data.wkt)

        }).finally(() => setFetchLoading(false))
    }
    useEffect(() => {
        if (featureId && featureId !== "null") {
            getFeatureInfo()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    return (<>
        {fetchLoading && <div className='fixed flex flex-col gap-2 justify-center items-center top-0 left-0 w-full h-full bg-white z-[1005]' >
            <ListLoader />
            <span className='text-lg text-primary'>لطفا چند لحظه صبر کنید</span>
        </div>}
        {(featureId && featureId !== "null" && featureData) && <MapBox farmLat={getDefaultCord().lat} farmLng={getDefaultCord().lng} defaultPolygon={featureData} zoom={getDefaultCord().zoom} />}
        {featureId === "null" && <MapBox farmLat={getDefaultCord().lat} farmLng={getDefaultCord().lng} zoom={getDefaultCord().zoom} />}

    </>

    )
}
