import { useGeoLocation } from "@/hooks"
import { useEffect, useState } from "react"
import useFetchWeatherQuery from "../../queries/useFetchWeatherQuery"
import { useOfflineStore } from "@/store/useOfflineStore"

const useWeatherWidget = () => {
    const { weather, setWeather } = useOfflineStore()
    const { location } = useGeoLocation()
    const [currentLat, setCurrentLat] = useState<number>(35.726574)
    const [currentLng, setCurrentLng] = useState<number>(51.4024449)

    const { data, isFetching: actionLoading, refetch } = useFetchWeatherQuery({ currentLat: currentLat, currentLng: currentLng })
    useEffect(() => {
        if (location) {
            setCurrentLat(location.lat)
            setCurrentLng(location.lng)
        }
    }, [location])
    useEffect(() => {
        if (data) {
            setWeather(data)
        }

    }, [data])



    const getIconUrl = (value: string) => {
        if (value.includes("باران")) {
            return "/images/home/rain.png"
        }
        else if (value.includes("برف")) {
            return "/images/home/snow.png"
        }
        else if (value.includes("ابر")) {
            return "/images/home/semi-sun.png"
        }
        else {
            return "/images/home/sun.png"
        }
    }

    return {
        weather,
        actionLoading,
        refetch,
        getIconUrl
    }
}
export default useWeatherWidget