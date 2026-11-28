import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";
import { useEffect, useRef, useState } from "react";
import type { AddPolyGonProp } from "./addPolygon.types";
import { WKTToPolygon } from "@/utils/global";
import { getTile, saveTile } from '@/utils/tileCache';
import { LocateFixed, ZoomIn } from "lucide-react";
import { MAP_URL } from "@/config/api";
import MapSearchMenu from "@/components/kit/MapSearchMenu";
import MapCurrentLocation from "@/components/kit/MapCurrentLocation";

const CachedTileLayer = L.TileLayer.extend({
    createTile: function (coords: any, done: any) {
        const tile = document.createElement('img');
        const z = coords.z;
        const x = coords.x;
        const y = coords.y;
        const key = `${z}/${x}/${y}`;

        tile.alt = '';
        tile.setAttribute('role', 'presentation');

        tile.width = this.getTileSize().x;
        tile.height = this.getTileSize().y;

        tile.onload = () => done(null, tile);
        tile.onerror = () => done(new Error('Tile load error'), tile);

        getTile(key)
            .then(blob => {
                if (blob) {
                    tile.src = URL.createObjectURL(blob);
                } else {
                    const url = this.getTileUrl(coords);
                    fetch(url)
                        .then(res => {
                            if (!res.ok) throw new Error('Failed to fetch tile');
                            return res.blob();
                        })
                        .then(blob => {
                            saveTile(key, blob).catch(() =>
                                console.warn('Failed to save tile in cache')
                            );
                            tile.src = URL.createObjectURL(blob);
                        })
                        .catch(() => {
                            tile.src = this.getTileUrl(coords);
                        });
                }
            })
            .catch(() => {
                tile.src = this.getTileUrl(coords);
            });

        return tile;
    },
});
export default function Index({
    defaultPolygon,
    farmLat,
    farmLng,
    zoom
}: AddPolyGonProp) {
    const [zoomLevel, setZoomLevel] = useState<number>(10);
    const [centerLocation, setCenterLocation] = useState<any>()
    const showUserLocation = () => {
        if (!navigator.geolocation) {
            alert("موقعیت مکانی در مرورگر شما پشتیبانی نمی‌شود.");
            return;
        }
        const blueDotIcon = L.icon({
            iconUrl: "/images/map/location-marker.svg",
            iconSize: [48, 48],
            iconAnchor: [24, 24],
        });
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                const userLatLng: L.LatLngExpression = [latitude, longitude];

                if (mapRefInstance.current) {
                    L.marker(userLatLng, { icon: blueDotIcon })
                        .addTo(mapRefInstance.current)
                        .bindPopup("موقعیت شما")
                        .openPopup();

                    mapRefInstance.current.setView(userLatLng, 15);
                }
            },
            (error) => {
                alert("دسترسی به موقعیت مکانی امکان‌پذیر نیست.");
                console.error("Geo error:", error);
            }
        );
    };
    const mapRef = useRef<HTMLDivElement | null>(null);
    const tempMarkerRef = useRef<L.Marker | null>(null);
    const mapRefInstance = useRef<L.Map | null>(null);
    const addTempMarker = (lat: number, lng: number) => {
        if (!mapRefInstance.current) return;
        const customIcon = L.icon({
            iconUrl: '/images/map/marker.svg',
            iconSize: [45, 45],
            iconAnchor: [22.5, 45],
            popupAnchor: [0, -45]
        });

        if (tempMarkerRef.current) {
            mapRefInstance.current.removeLayer(tempMarkerRef.current);
        }
        tempMarkerRef.current = L.marker([lat, lng], { icon: customIcon })
            .addTo(mapRefInstance.current);
        mapRefInstance.current.flyTo([lat, lng], 15);
        return tempMarkerRef.current;
    }
    const goToLocation = (lat: number, lng: number, zoom?: number) => {
        if (!mapRefInstance.current) return;

        const map = mapRefInstance.current;

        if (zoom) {
            map.flyTo([lat, lng], zoom);
        } else {
            map.panTo([lat, lng]);
        }
        addTempMarker(lat, lng)
    };
    useEffect(() => {
        if (mapRef.current && !mapRefInstance.current) {
            const map = L.map(mapRef.current, {
                zoomControl: false,
                attributionControl: false,
                rotateControl: false,
            }).setView(
                defaultPolygon ? [WKTToPolygon(defaultPolygon)[0][0], WKTToPolygon(defaultPolygon)[0][1]] : [Number(farmLat), Number(farmLng)],
                zoom
            );
            const handleZoom = () => {
                setZoomLevel(map.getZoom());
            };
            setZoomLevel(map.getZoom());
            map.on("zoom", handleZoom);
            mapRefInstance.current = map;
            const baseLayer = new (CachedTileLayer as any)(MAP_URL, {
                maxZoom: 20,
                subdomains: "0123",
            });
            baseLayer.addTo(map);

        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    useEffect(() => {
        if (!mapRefInstance.current) return;
        const map = mapRefInstance.current;
        const handleMove = () => {

            const center = map.getCenter();
            const centerLat = center.lat;
            const centerLng = center.lng;

            setCenterLocation({ lat: centerLat, lng: centerLng })
        };
        map.whenReady(handleMove);
        map.on("moveend", handleMove);
        return () => {
            map.off("moveend", handleMove);
        };
    }, []);
    return (
        <section className="relative z-[1001]  w-full h-full" >
            <div className="bg-[#2155ff9f] fixed z-[10000] left-0 top-0 text-white rounded-br-full  px-4 mr-auto flex items-center gap-2 justify-center">
                <ZoomIn className="w-[20px]" />
                <span className="text-xs">میزان بزرگ نمایی</span>
                <span className="font-bold">{Math.trunc(zoomLevel)}</span>
            </div>
            <MapSearchMenu goToLocation={goToLocation} />
            <div className="w-full fixed flex items-center bottom-[10%] z-[1002]">
                <MapCurrentLocation lat={centerLocation?.lat} lng={centerLocation?.lng} />
            </div>
            <button
                className="rounded-full w-[40px] h-[40px] flex justify-center items-center fixed bottom-[140px] right-2 bg-purple-600 z-[1005]"
                onClick={() => {
                    showUserLocation();
                }}
            >
                <LocateFixed className="w-[20px] text-white shadow-xl" />
            </button>
            <section ref={mapRef} className="h-[100%]  w-full gap-1" />
        </section>
    );
}





