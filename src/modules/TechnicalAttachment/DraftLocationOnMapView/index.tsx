import { useSearchParams } from 'react-router-dom';
import MapBox from './components/MapBox'

export default function Index() {
    const [searchParams] = useSearchParams()
    const geoInWkt = searchParams.get("geoInWkt")
    return <MapBox farmLat={"34.344787"} farmLng={"53.255373"} defaultPolygon={geoInWkt} />


}
