import { useMemo } from "react";

const useDeviceType = () => {
    const isMobile = useMemo(() => {
        const byUserAgent = /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        const byTouch = navigator.maxTouchPoints > 0;

        return byUserAgent || byTouch;
    }, []);

    return { isMobile, isDesktop: !isMobile };
};

export default useDeviceType;