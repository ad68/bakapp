import { Outlet, useLocation } from "react-router-dom";
import Footer from '../Footer'
export default function Index() {
    const location = useLocation();
    const pathname = location.pathname;
    return (
        <section className="pb-[60px]">
            <Outlet />
            {!pathname.startsWith("/contract") && !pathname.startsWith("/webcam") && <Footer />}
        </section>
    );
}
