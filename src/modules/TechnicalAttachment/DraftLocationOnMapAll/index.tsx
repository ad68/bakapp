import { useSearchParams } from 'react-router-dom';
import MapBox from './components/MapBox'
import { useAuthStore } from '@/store/authStore';
import { useEffect, useState } from 'react';

export default function Index() {
    const [searchParams] = useSearchParams()
    const [currentLat, setCurrentLat] = useState<any>()
    const [currentLng, setCurrentLng] = useState<any>()
    const defaultLat = searchParams.get("lat") ?? ""
    const defaultLng = searchParams.get("lng") ?? ""
    const geoInWkt = searchParams.get("geoInWkt") ?? ""


    const { userInfo } = useAuthStore()
    const lat = "34.344787"
    const lng = "53.255373"
    const [countryMapMode, setCountryMapMode] = useState(true)
    useEffect(() => {
        if (defaultLat && defaultLng) {
            setCountryMapMode(false);
            setCurrentLat(defaultLat)
            setCurrentLng(defaultLng)
        }
        else if (userInfo?.latitude) {
            setCurrentLat(userInfo.latitude)
            setCurrentLng(userInfo.longitude)
            setCountryMapMode(false)
        }
        else {
            setCurrentLat(lat)
            setCurrentLng(lng)
            setCountryMapMode(true)
        }
    }, [userInfo])
    return <>

        {currentLat && countryMapMode && <MapBox farmLat={currentLat} farmLng={currentLng} zoom={5} defaultPolygon={geoInWkt} />}
        {currentLat && !countryMapMode && <MapBox farmLat={currentLat} farmLng={currentLng} zoom={15} defaultPolygon={geoInWkt} />}
    </>
}