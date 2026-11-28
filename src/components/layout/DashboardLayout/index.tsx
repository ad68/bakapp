import { Outlet, useLocation } from "react-router-dom";
import Footer from '../Footer'
export default function Index() {
    const location = useLocation();

    const pathname = location.pathname;
    return (

        <section className={`h-full w-full  m-auto  ${!pathname.startsWith("/technical-attachment/location-on-map") && !pathname.startsWith("/technical-attachment/draft-location-on-map") && !pathname.startsWith("/offline/location-on-map") && !pathname.startsWith("/offline/draft-location-on-map-all") ? `pb-[70px] max-w-xl` : `max-w-7xl`}`}>
            <Outlet />
            {!pathname.startsWith("/technical-attachment/location-on-map") && !pathname.startsWith("/technical-attachment/draft-location-on-map") && !pathname.startsWith("/offline/location-on-map") && !pathname.startsWith("/offline/draft-location-on-map-all") && <Footer />}
        </section>
    );
}
