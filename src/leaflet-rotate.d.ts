import 'leaflet';

declare module 'leaflet' {
    interface MapOptions {
        rotate?: boolean;
        bearing?: number;
        touchRotate?: boolean,
        rotateControl?: any,
        gestureHandling?: boolean
    }

    interface Map {
        setBearing(angle: number): void;
        getBearing(): number;
    }
}
