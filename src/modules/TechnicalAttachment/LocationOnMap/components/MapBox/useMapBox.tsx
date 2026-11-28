import { toastError, toastSuccess } from '@/components/kit/toast';
import { useAxiosWithToken } from '@/hooks';
import { renderToString } from 'react-dom/server';
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom';
import L from "leaflet";
import "leaflet-draw";
import "leaflet-rotate";
import WKT from "terraformer-wkt-parser";
import * as turf from '@turf/turf';
import { normalizeWKTPolygon, WKTToPolygon } from '@/utils/global';
import { isDev } from '@/config/env';

import { ChevronLeft, User } from 'lucide-react';
const PopupContent = ({ nationalCode, policyId, fullName, description }: { nationalCode: string; policyId: string, fullName: string, description: string }) => (
    <div style={{ fontFamily: "IRANSansX" }} className='w-[200px] max-h-[200px] overflow-auto pl-3 shadow-lg p-2 flex flex-col  gap-[5px] bg-slate-100 rounded-xl'>
        {fullName && <div className='flex items-center gap-1'>
            <div className='flex items-center gap-[2px]'>
                <ChevronLeft className='text-blue-500' size={15} />
                <span>نام:</span>
            </div>
            <span className="font-bold">{fullName}</span>
        </div>}
        {policyId && <div className='flex items-center gap-1'>
            <div className='flex items-center gap-[2px]'>
                <ChevronLeft className='text-blue-500' size={15} />
                <span>شماره بیمه نامه:</span>
            </div>
            <span className="font-bold">{policyId}</span>
        </div>}
        {nationalCode && <div className='flex items-center gap-1'>

            <div className='flex items-center gap-[2px]'>
                <ChevronLeft className='text-blue-500' size={15} />
                <span>کد ملی:</span>
            </div>
            <span className="font-bold">{nationalCode}</span>
        </div>}
        {description && <div className='flex flex-col  gap-1'>
            <hr />
            <div className='flex items-center gap-[2px]'>
                <span>توضیحات:</span>
            </div>
            <p className="text-justify font-bold !m-0">{description}</p>
        </div>}
        {
            !fullName && !nationalCode && !policyId && !description && <div className='flex text-center m-auto font-bold text-red-500'>اطلاعاتی وجود ندارد</div>
        }


    </div>
);
const MapButton = () => (
    <button style={{ fontFamily: "IRANSansX" }} className='bg-rose-500 text-white shadow-lg p-1   rounded-xl'>
        <User size={18} />
    </button>
);
//
// ──────────────────────────────────────────────────────────────
//   :::::: B U S I N E S S : :  :   :    :     :        :          :
// ──────────────────────────────────────────────────────────────
//
const useMapBox = ({ defaultPolygon, zoom, farmLat, farmLng }: any) => {
    ///for change satelite layer
    const layersRef = useRef<{
        neshan?: L.TileLayer;
        google?: L.TileLayer;
    }>({});
    type LatLng = [number, number];
    type Polygon = LatLng[];
    type Polygons = Polygon[];
    const currentLayerRef = useRef<L.TileLayer | null>(null);
    const [searchParams] = useSearchParams()
    const subjectItemId = searchParams.get("subjectItemId")
    const policyId = searchParams.get("policyId")
    const reviewId = searchParams.get("reviewId")
    const mapRef = useRef<HTMLDivElement | null>(null);
    const mapRefInstance = useRef<L.Map | null>(null);
    const drawnItemsRef = useRef<L.FeatureGroup>(new L.FeatureGroup());
    const drawControlRef = useRef<L.Control.Draw | null>(null);
    ///hampooshani states
    const [cornerLocation, setCornerLocation] = useState<any>()
    const [centerLocation, setCenterLocation] = useState<any>()
    const [hampooshaniStatus, setHampooshaniStatus] = useState<any>()
    //////////////////////////////////////////
    const [zoomLevel, setZoomLevel] = useState<number>(16);
    const extraPolygonsRef = useRef<L.FeatureGroup>(new L.FeatureGroup());
    const [showExtraPolygons, setShowExtraPolygons] = useState(false);
    const [hampLoading, setHampLoading] = useState(false)
    ////for map rotate value
    const [bearing, setBearing] = useState<any>(0);
    //////
    const [hasPolygon, setHasPolygon] = useState(false);
    const [isStartDrawing, setIsStartDrawing] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [geoInWkt, setGeoInWkt] = useState<any>()
    const [actionLoading, setActionLoading] = useState(false)
    const [hectares, setHectares] = useState<string>('0')
    const [meter, setMeter] = useState<string>('0')
    const navigate = useNavigate()
    const tempMarkerRef = useRef<L.Marker | null>(null);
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


    /*  const removeTempMarker = () => {
         if (!mapRefInstance.current || !tempMarkerRef.current) return;
 
         mapRefInstance.current.removeLayer(tempMarkerRef.current);
         tempMarkerRef.current = null;
     } */
    useEffect(() => {
        if (mapRef.current && !mapRefInstance.current) {
            const map = L.map(mapRef.current, {
                zoomControl: false,
                attributionControl: false,
                rotate: true,
                bearing: 0,
                touchRotate: true,
                rotateControl: false,
                gestureHandling: true
            }).setView(
                defaultPolygon ? [WKTToPolygon(defaultPolygon)[0][0], WKTToPolygon(defaultPolygon)[0][1]] : [Number(farmLat), Number(farmLng)],
                zoom ? zoom : 16
            );

            mapRefInstance.current = map;
            setBearing(mapRefInstance.current.getBearing());

            // آپدیت هنگام چرخش
            mapRefInstance.current.on('rotate', () => {
                const newBearing = mapRefInstance.current && mapRefInstance.current.getBearing();
                setBearing(newBearing);
            });
            /*  const baseLayer = L.tileLayer(MAP_URL, {
                 maxZoom: 20,
                 subdomains: "0123",
             }); */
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


            // پیش‌فرض
            currentLayerRef.current = layersRef.current.google!;
            currentLayerRef.current.addTo(map);
            /*  baseLayer.addTo(map); */
            map.addLayer(drawnItemsRef.current);
            const handleZoom = () => {
                setZoomLevel(map.getZoom());
            };
            setZoomLevel(map.getZoom());
            map.on("zoom", handleZoom);
            /*  map.on('dragstart', removeTempMarker); */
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
            /*  map.on('moveend', function () {
                
                 var center = map.getCenter();
 
                 var lat = center.lat;
                 var lng = center.lng;
 
                 console.log("Latitude: " + lat + ", Longitude: " + lng);
 
 
             }); */

            drawControlRef.current = drawControl;
            map.addControl(drawControl);

            // when user add one dot on map polygon auto complete
            map.on("draw:drawvertex", () => {
                if (!drawControlRef.current) return;
                const polygonHandler = (drawControlRef.current as any)._toolbars.draw._modes.polygon.handler;
                const pointsCount = polygonHandler._markers?.length || 0;

                if (pointsCount === 3) {
                    polygonHandler.completeShape();
                }
            });

            // new polygon event
            map.on(L.Draw.Event.CREATED, function (event: any) {
                const layer = event.layer;
                drawnItemsRef.current.addLayer(layer);
                updatePolygonState();

                (drawControlRef.current as any)._toolbars.edit._modes.edit.handler.enable();
                setIsEditing(true);
            });

            //polygon edit event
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
                console.log("defaultPolygonWkt", defaultPolygon);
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

        /*  setPolygonsState(polygons); */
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
                    console.log('feature.geometry', feature.geometry)
                    setGeoInWkt(wkt);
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
    const locateSubjectItem = () => {
        setActionLoading(true)
        const params = {
            reviewId: reviewId && parseInt(reviewId),
            policyId: policyId && parseInt(policyId),
            subjectItemId: subjectItemId && parseInt(subjectItemId),
            subjectNotExist: false,
            isTest: isDev,
            geoInWkt: normalizeWKTPolygon(geoInWkt),
        }
        useAxiosWithToken.post("/sabka/technical/annex/add/locate-subject-item", params).then(() => {
            toastSuccess("با موفقیت ذخیره شد")
            navigate(-1)
        }).finally(() => { setActionLoading(false) })
    }
    const deleteAll = () => {
        drawnItemsRef.current.clearLayers();
        updatePolygonState();
        setGeoInWkt("");
        setIsEditing(false);
        setIsStartDrawing(false)
    };
    const enableEdit = () => {
        if (!drawControlRef.current) return;
        (drawControlRef.current as any)._toolbars.edit._modes.edit.handler.enable();
        setIsEditing(true);
    };
    const disableEditAndLog = () => {
        if (!drawControlRef.current) return;
        (drawControlRef.current as any)._toolbars.edit._modes.edit.handler.disable();
        updatePolygonState();
        setIsEditing(false);
    };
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
    ////hampooshani effect for get corner location of map
    /////for show near polygon
    const addExtraPolygons = (polygons: L.LatLngExpression[][]) => {

        extraPolygonsRef.current.clearLayers();
        polygons.forEach((polygon) => {
            const poly = L.polygon(polygon, {
                color: "blue",
                weight: 2,
                fillColor: "#3b82f6",
                fillOpacity: 0.3,
            });
            extraPolygonsRef.current.addLayer(poly);
        });
    };
    const addExtraPolygonsDraft = (polygons: L.LatLngExpression[][], info?: any[]) => {
        console.log('infoList', info)
        extraPolygonsRef.current.clearLayers();
        polygons.forEach((polygon, index) => {
            const poly = L.polygon(polygon, {
                color: "blue",
                weight: 2,
                fillColor: "#3b82f6",
                fillOpacity: 0.3,
            });

            const center = poly.getBounds().getCenter();
            const popupHtml = renderToString(
                <PopupContent
                    fullName={info?.[index]?.fullName}
                    nationalCode={info?.[index]?.nationalCode}
                    policyId={info?.[index]?.policyId}
                    description={info?.[index]?.description}
                />
            );
            const buttonHtml = renderToString(
                <MapButton />
            );
            const icon = L.divIcon({
                html: buttonHtml,
                className: 'polygon-action-icon',
                iconSize: [30, 30]
            });
            /*  poly.bindPopup("<h1>ali</h1>").openPopup(); */
            /*  const marker = L.marker(center, { icon })
                 .on('click', () => console.log('info', info && info[index])); */
            const marker = L.marker(center, { icon })
                .bindPopup(popupHtml)
            /* .on('click', () => console.log('info', info && info[index])); */

            extraPolygonsRef.current.addLayer(poly);
            extraPolygonsRef.current.addLayer(marker);
        });
    };
    //////near polygon handler
    const handleHideExtraPolygons = () => {
        if (!mapRefInstance.current) return;
        mapRefInstance.current.removeLayer(extraPolygonsRef.current);
        setShowExtraPolygons(false)
    };
    const handleShowExtraPolygons = () => {
        if (!mapRefInstance.current) return;
        mapRefInstance.current.addLayer(extraPolygonsRef.current);
        setShowExtraPolygons(true)
    };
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

    function swapLatLng(polygons: Polygons): Polygons {
        return polygons.map(polygon =>
            polygon.map(([lat, lng]) => [lng, lat] as LatLng)
        );
    }
    ////hampooshani effect for get corner location of map
    useEffect(() => {
        if (!mapRefInstance.current) return;
        const map = mapRefInstance.current;
        const handleMove = () => {
            const bounds = map.getBounds();
            const north = bounds.getNorth();
            const south = bounds.getSouth();
            const east = bounds.getEast();
            const west = bounds.getWest();
            const center = map.getCenter();
            const centerLat = center.lat;
            const centerLng = center.lng;
            /*  console.log("map corner", {
                 north,
                 south,
                 east,
                 west
             });
             console.log("map center", {
                 centerLat,
                 centerLng,
 
             }); */
            setCornerLocation({ north: north, south: south, east: east, west: west })
            setCenterLocation({ lat: centerLat, lng: centerLng })
        };
        map.whenReady(handleMove);
        map.on("moveend", handleMove);
        return () => {
            map.off("moveend", handleMove);
        };
    }, []);
    const getCornersData = () => {
        setHampLoading(true)
        let params = {
            south: cornerLocation.south,
            north: cornerLocation.north,
            east: cornerLocation.east,
            west: cornerLocation.west,
            zoom: zoomLevel,
            agriYearId: Number(hampooshaniStatus)
        }
        useAxiosWithToken.post("/sabka/technical/annex/overlap", params).then(res => {
            let arr: any = []
            console.log('res.data', res.data)
            res.data?.features?.forEach((item: any) => {
                if (item.geometry?.type === "Polygon") {
                    arr.push(item?.geometry?.coordinates[0])
                }
            });
            addExtraPolygons(swapLatLng([...arr]))
            handleShowExtraPolygons()
        }).catch(() => toastError("دریافت پلی گان ها با خطا مواجه شده است")).finally(() => setHampLoading(false))
    }
    const getCornersDataDraft = (priority: any) => {
        setHampLoading(true)
        let params = {
            priority: priority
        }
        useAxiosWithToken.post("/sabka/draft/locate/get-overlay-map-by-filter", params).then(res => {
            let coordinates: any = []
            let infoList: any = []
            console.log('res.data', res.data)
            infoList = res.data
            res.data?.forEach((item: any) => {
                if (item.geoInfo?.type === "Polygon") {
                    coordinates.push(item?.geoInfo?.coordinates[0])
                }
            });
            addExtraPolygonsDraft(swapLatLng([...coordinates]), infoList)
            handleShowExtraPolygons()
        }).catch(() => toastError("دریافت پلی گان ها با خطا مواجه شده است")).finally(() => setHampLoading(false))
    }
    const resetRotation = () => {
        if (mapRefInstance.current) {
            mapRefInstance.current.setBearing(0);
            setBearing(0);
        }
    };
    useEffect(() => {
        if ([20, 22, 23, 24].includes(hampooshaniStatus)) {
            getCornersData()
        }
        else if ([1, 2, 3].includes(hampooshaniStatus)) {
            {
                getCornersDataDraft(hampooshaniStatus)
            }
        }
    }, [hampooshaniStatus])

    return {
        enableEdit,
        disableEditAndLog,
        goToLocation,
        handleHideExtraPolygons,
        showUserLocation,
        startDrawing,
        locateSubjectItem,
        handleShowExtraPolygons,
        deleteAll,
        meter,
        setHampooshaniStatus,
        hampooshaniStatus,
        showExtraPolygons,
        hampLoading,
        hectares,
        actionLoading,
        hasPolygon,
        isStartDrawing,
        isEditing,
        mapRef,
        zoomLevel,
        layersRef,
        mapRefInstance,
        currentLayerRef,
        navigate,
        bearing,
        resetRotation,
        centerLocation

    }
}
export default useMapBox