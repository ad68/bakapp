
import { useAuthStore } from '@/store/authStore'
import MapBox from './components/MapBox'
import { useEffect, useState } from 'react'


export default function Index() {
    const { userInfo } = useAuthStore()

    const lat = "34.344787"
    const lng = "53.255373"
    const [countryMapMode, setCountryMapMode] = useState(true)
    useEffect(() => {
        console.log('userInfo', userInfo)
        if (userInfo?.latitude) {
            setCountryMapMode(false)
        }
        else {
            setCountryMapMode(true)
        }
    }, [userInfo])


    return (<>
        {countryMapMode && <MapBox farmLat={userInfo?.latitude ? userInfo?.latitude : lat} farmLng={userInfo?.longitude ? userInfo?.longitude : lng} zoom={5} />}
        {!countryMapMode && <MapBox farmLat={userInfo?.latitude ? userInfo?.latitude : lat} farmLng={userInfo?.longitude ? userInfo?.longitude : lng} zoom={10} />}
    </>
    )
}
