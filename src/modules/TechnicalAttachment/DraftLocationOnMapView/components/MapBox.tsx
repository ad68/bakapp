import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";
import WKT from "terraformer-wkt-parser";
import * as turf from '@turf/turf';
import { useEffect, useRef, useState } from "react";
import { MapPinPlus, RocketIcon, Undo2 } from "lucide-react";
import type { AddPolyGonProp } from "./addPolygon.types";
import CustomButton from "@/components/kit/CustomButton";
import { WKTToPolygon } from "@/utils/global";
import { useNavigate } from "react-router-dom";
import MapLayerMenu from "@/components/kit/MapLayerMenu";
export default function Index({
    defaultPolygon,
    farmLat,
    farmLng,
}: AddPolyGonProp) {
    const layersRef = useRef<{
        neshan?: L.TileLayer;
        google?: L.TileLayer;
    }>({});
    const currentLayerRef = useRef<L.TileLayer | null>(null);
    const mapRef = useRef<HTMLDivElement | null>(null);
    const mapRefInstance = useRef<L.Map | null>(null);
    const drawnItemsRef = useRef<L.FeatureGroup>(new L.FeatureGroup());
    const drawControlRef = useRef<L.Control.Draw | null>(null);
    const [polygonsState, setPolygonsState] = useState<L.LatLng[][]>([]);
    const [hasPolygon, setHasPolygon] = useState(false);
    const [isStartDrawing, setIsStartDrawing] = useState(false);

    const [geoInWkt, setGeoInWkt] = useState<string>()


    const [hectares, setHectares] = useState<string>('0')
    const [meter, setMeter] = useState<string>('0')
    const navigate = useNavigate()
    useEffect(() => {
        if (mapRef.current && !mapRefInstance.current) {
            const map = L.map(mapRef.current, {
                zoomControl: false,
                attributionControl: false,
            }).setView(
                defaultPolygon ? [WKTToPolygon(defaultPolygon)[0][0], WKTToPolygon(defaultPolygon)[0][1]] : [Number(farmLat), Number(farmLng)],
                16
            );
            mapRefInstance.current = map;

            /*   const baseLayer = L.tileLayer(MAP_URL, {
                  maxZoom: 20,
                  subdomains: "0123",
              });
              baseLayer.addTo(map); */
            layersRef.current.neshan = L.tileLayer(
                "https://sat.neshanmap.ir/v1.0/{z}/{x}/{y}",
                { maxZoom: 20 }
            );

            layersRef.current.google = L.tileLayer(
                "https://mt{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}",
                {
                    maxZoom: 24,
                    subdomains: "0123",
                }
            );
            map.addLayer(drawnItemsRef.current);

            const drawControl = new L.Control.Draw({
                draw: {
                    polygon: {
                        shapeOptions: {
                            color: "yellow",
                            weight: 2,
                            fillColor: "#1de477",
                            fillOpacity: 0.5,
                        },
                    },
                    polyline: false,
                    rectangle: false,
                    circle: false,
                    marker: false,
                    circlemarker: false,
                },
                edit: {
                    featureGroup: drawnItemsRef.current,
                },
            });

            drawControlRef.current = drawControl;
            map.addControl(drawControl);

            // وقتی کاربر یک نقطه روی نقشه میذاره، تعداد نقاط رو چک کن و اگر رسید به 3 خودکار پلی‌گان رو تکمیل کن
            map.on("draw:drawvertex", () => {
                if (!drawControlRef.current) return;
                const polygonHandler = (drawControlRef.current as any)._toolbars.draw._modes.polygon.handler;
                const pointsCount = polygonHandler._markers?.length || 0;

                if (pointsCount === 3) {
                    polygonHandler.completeShape();
                }
            });

            // رویداد ایجاد پلی‌گان جدید
            map.on(L.Draw.Event.CREATED, function (event: any) {
                const layer = event.layer;
                drawnItemsRef.current.addLayer(layer);
                updatePolygonState();

                (drawControlRef.current as any)._toolbars.edit._modes.edit.handler.enable();

            });

            // رویداد ویرایش پلی‌گان
            map.on(L.Draw.Event.EDITED, function () {
                updatePolygonState();
            });


            map.on(L.Draw.Event.DELETED, function () {
                updatePolygonState();
            });


            if (defaultPolygon) {
                const myDefaultPolygon = L.polygon(WKTToPolygon(defaultPolygon), {
                    color: "yellow",
                    weight: 2,
                    fillColor: "#1de477",
                    fillOpacity: 0.5,
                });
                drawnItemsRef.current.addLayer(myDefaultPolygon);
                updatePolygonState();
                console.log("defaultPolygon", defaultPolygon);
                console.log("defaultPolygon", WKTToPolygon(defaultPolygon));
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const updatePolygonState = () => {
        const polygons: L.LatLng[][] = [];
        drawnItemsRef.current.eachLayer((layer: any) => {
            if (layer instanceof L.Polygon && layer.getLatLngs) {
                const latlngs = layer.getLatLngs();
                if (Array.isArray(latlngs) && Array.isArray(latlngs[0])) {
                    polygons.push(latlngs[0] as L.LatLng[]);
                }
            }
        });

        setPolygonsState(polygons);
        setHasPolygon(polygons.length > 0);
        logPolygonsAsWkt();
    };
    const logPolygonsAsWkt = () => {
        if (!drawnItemsRef.current) return;
        const geojson = drawnItemsRef.current.toGeoJSON();
        if ("features" in geojson) {
            geojson.features.forEach((feature: any) => {
                if (feature.geometry.type === "Polygon") {
                    const wkt = WKT.convert(feature.geometry);
                    setGeoInWkt(wkt);
                    // ✅ محاسبه مساحت با turf
                    const areaInSquareMeters = turf.area(feature);
                    const areaInHectares = areaInSquareMeters / 10000;
                    console.log(`📏 مساحت: ${areaInSquareMeters.toFixed(2)} متر مربع`);
                    console.log(`📏 مساحت: ${areaInHectares.toFixed(3)} هکتار`);
                    setMeter(areaInSquareMeters.toFixed(2))
                    setHectares(areaInHectares.toFixed(4))
                }
            });
        }
    };
    const startDrawing = () => {
        if (!mapRefInstance.current) return;

        if (drawControlRef.current) {
            mapRefInstance.current.removeControl(drawControlRef.current);
        }
        const newDrawControl = new L.Control.Draw({
            draw: {
                polygon: {
                    shapeOptions: {
                        color: "yellow",
                        weight: 2,
                        fillColor: "#1de477",
                        fillOpacity: 0.5,
                    },
                },
                polyline: false,
                rectangle: false,
                circle: false,
                marker: false,
                circlemarker: false,
            },
            edit: {
                featureGroup: drawnItemsRef.current,
            },
        });
        drawControlRef.current = newDrawControl;
        mapRefInstance.current.addControl(newDrawControl);
        // فعال کردن ابزار رسم polygon جدید
        const polygonHandler = (newDrawControl as any)._toolbars.draw._modes.polygon.handler;
        polygonHandler.enable();
        setIsStartDrawing(true);
    };




    useEffect(() => {
        // هر زمان polygonsState تغییر کرد میتونی اینجا کار کنی
    }, [polygonsState]);
    useEffect(() => {
        console.log("geooInnnnn", geoInWkt)
    }, [geoInWkt])
    useEffect(() => {
        console.log("isDrawingPolygon", isStartDrawing)
    }, [isStartDrawing])


    return (
        <section className="relative z-[1001]  w-full h-full" >
            <section ref={mapRef} className="h-[100%]  w-full gap-1" />
            <section className="fixed z-[1002] left-0 top-0 h-[8%]  overflow-x-auto w-full flex">
                <section className="w-full bg-[#ffffffc9] flex justify-between shadow-2xl flex-row items-center gap-1 px-2">
                    <div className="flex gap-1">
                        {!hasPolygon && (
                            <button
                                className={`${isStartDrawing ? `bg-primary` : `bg-blue-500`} flex items-center gap-2 rounded-full py-1 px-3 text-white`}
                                disabled={isStartDrawing}
                                onClick={startDrawing}
                            >

                                {isStartDrawing ? <MapPinPlus /> : <RocketIcon />}

                                <span className="text-xs">{isStartDrawing ? "شروع به رسم کنید" : "شروع"}</span>
                            </button>
                        )}


                    </div>
                    <div className="flex items-center gap-2 text-[12px]">
                        <span className="text-[10px]">مساحت:</span>
                        <div className="text-[11px] font-semibold">
                            <div>{hectares} هکتار</div>
                            <div>{meter} متر</div>
                        </div>
                    </div>
                </section>
            </section>
            <MapLayerMenu currentLayerRef={currentLayerRef} layersRef={layersRef} mapRefInstance={mapRefInstance} top="top-[70px]" />

            <section className="w-full fixed bg-[#ffffff87] flex items-center z-[1002] left-0 bottom-0 h-[8%] gap-1 pr-1  justify-end pl-2">

                <div className="flex gap-1">
                    <CustomButton
                        variant="outlined"
                        round
                        onClick={() => navigate(-1)}
                    >
                        <Undo2 className="w-[20px]" />
                        <span className="text-xs">بازگشت</span>
                    </CustomButton>

                </div>
            </section>


        </section>
    );
}
