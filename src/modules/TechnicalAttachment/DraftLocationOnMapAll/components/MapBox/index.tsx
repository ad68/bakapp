import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw";
import "leaflet-rotate";
import "leaflet-draw/dist/leaflet.draw.css";
import WKT from "terraformer-wkt-parser";
import * as turf from '@turf/turf';
import { useEffect, useRef, useState } from "react";
import { CheckIcon, ChevronLeft, DeleteIcon, Edit2Icon, LocateFixed, MapPinPlus, RocketIcon, Undo2, User, ZoomIn } from "lucide-react";
import type { AddPolyGonProp } from "./mapBox.types";
import CustomButton from "@/components/kit/CustomButton";
import { normalizeWKTPolygon, WKTToPolygon } from "@/utils/global";
import { useAxiosWithToken } from "@/hooks";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toastError, toastSuccess } from "@/components/kit/toast";
import CustomTextArea from "@/components/kit/CustomTextArea";
import HampooshaniMenu from "./components/HampooshaniMenu";
import CustomTextBox from "@/components/kit/CustomTextBox";
import MapSearchMenu from "@/components/kit/MapSearchMenu";
import MapLayerMenu from "@/components/kit/MapLayerMenu";
import { renderToString } from "react-dom/server";
import NorthMapBtn from "@/components/kit/NorthMapBtn";
import MapCurrentLocation from "@/components/kit/MapCurrentLocation";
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
export default function Index({
    defaultPolygon,
    farmLat,
    farmLng,
    zoom
}: AddPolyGonProp) {
    const [searchParams] = useSearchParams()
    const layersRef = useRef<{
        neshan?: L.TileLayer;
        google?: L.TileLayer;
    }>({});
    const currentLayerRef = useRef<L.TileLayer | null>(null);
    /*  const policyId = searchParams.get("policyId") */

    const draftId = searchParams.get("draftId")

    const editedDescription = searchParams.get("description")
    const mapRef = useRef<HTMLDivElement | null>(null);
    const mapRefInstance = useRef<L.Map | null>(null);
    const drawnItemsRef = useRef<L.FeatureGroup>(new L.FeatureGroup());
    const drawControlRef = useRef<L.Control.Draw | null>(null);
    ///hampooshani states
    const [cornerLocation, setCornerLocation] = useState<any>()
    const [centerLocation, setCenterLocation] = useState<any>()
    const [hampooshaniStatus, setHampooshaniStatus] = useState<any>()
    const [zoomLevel, setZoomLevel] = useState<number>(16);
    const extraPolygonsRef = useRef<L.FeatureGroup>(new L.FeatureGroup());
    const [showExtraPolygons, setShowExtraPolygons] = useState(false);
    const [hampLoading, setHampLoading] = useState(false)
    ////for map rotate value
    const [bearing, setBearing] = useState<any>(0);
    //////
    const [policyId, setPolicyId] = useState<any>(searchParams.get("policyId") ?? searchParams.get("policyId"))
    const [fullName, setFullName] = useState<any>(searchParams.get("fullName") ?? searchParams.get("fullName"))
    const [description, setDescription] = useState<string | null>(searchParams.get("description") ?? searchParams.get("description"))
    const [nationalCode, setNationalCode] = useState<string | null>(searchParams.get("nationalCode") ?? searchParams.get("nationalCode"))
    const [hasPolygon, setHasPolygon] = useState(false);
    const [isStartDrawing, setIsStartDrawing] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [geoInWkt, setGeoInWkt] = useState<any>()

    const [actionLoading, setActionLoading] = useState(false)
    const [descModalIsOpen, setDescModalIsOpen] = useState(false)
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
                defaultPolygon ? 18 : zoom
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

            // پیش‌فرض
            currentLayerRef.current = layersRef.current.neshan!;
            currentLayerRef.current.addTo(map);
            map.addLayer(drawnItemsRef.current);
            const handleZoom = () => {
                setZoomLevel(map.getZoom());
            };
            setZoomLevel(map.getZoom());
            map.on("zoom", handleZoom);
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
                setIsEditing(true);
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
    useEffect(() => {
        setDescription(editedDescription === "null" ? "" : editedDescription)
    }, [editedDescription])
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
    const createDraft = () => {
        setActionLoading(true)
        const params = {
            /*     reviewId: reviewId && parseInt(reviewId), */
            policyId: policyId,
            fullName: fullName,
            nationalCode: nationalCode,
            geoInWkt: normalizeWKTPolygon(geoInWkt),
            description: description,
            squareMeter: meter,
            hectare: hectares
        }
        useAxiosWithToken.post("/sabka/draft/locate/add", params).then(() => {
            toastSuccess("با موفقیت ذخیره شد")
            navigate(-1)
        }).finally(() => { setActionLoading(false) })
    }
    const editDraft = () => {
        setActionLoading(true)
        const params = {
            /*  reviewId: reviewId && parseInt(reviewId), */
            policyId: policyId,
            geoInWkt: geoInWkt,
            description: description,
            fullName: fullName,
            nationalCode: nationalCode,
            squareMeter: meter,
            hectare: hectares
        }
        useAxiosWithToken.put("/sabka/draft/locate/edit/" + draftId, params).then(() => {
            toastSuccess("با موفقیت ذخیره شد")
            navigate(-1)
        }).finally(() => { setActionLoading(false) })
    }
    const saveToDraft = () => {
        if (defaultPolygon) {
            editDraft()
        }
        else {
            createDraft()
        }
    }
    const showDescModal = () => {
        setDescModalIsOpen(true)
    }
    useEffect(() => {
        console.log("defaultPolygonWkt", defaultPolygon);
        /* console.log("defaultPolygon", WKTToPolygon(defaultPolygon)); */
    }, [defaultPolygon])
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

    type LatLng = [number, number];
    type Polygon = LatLng[];
    type Polygons = Polygon[];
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
    const resetRotation = () => {
        if (mapRefInstance.current) {
            mapRefInstance.current.setBearing(0);
            setBearing(0);
        }
    };
    return (
        <section className="relative z-[1001]  w-full h-full" >
            <section ref={mapRef} className="h-[100%]  w-full gap-1" />
            <section className="fixed  z-[1002] left-0 top-0 h-[12%]  overflow-x-auto w-full flex flex-col ">
                <section className="w-full bg-[#ffffffc9] py-2 flex justify-between shadow-2xl flex-row items-center gap-1 px-2">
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

                        {hasPolygon && (
                            <>
                                <button
                                    onClick={deleteAll}
                                    className="bg-red-500 w-[110px] flex gap-2 py-1 px-3 items-center rounded-full text-white"
                                >
                                    <DeleteIcon />
                                    <span className="text-xs">پاک کردن</span>
                                </button>

                                {!isEditing && (
                                    <button
                                        onClick={enableEdit}
                                        className="bg-yellow-500 w-[90px] flex gap-2 py-1 px-3 items-center rounded-full text-white"
                                    >
                                        <Edit2Icon className="w-[18px]" />
                                        <span className="text-xs">ویرایش</span>
                                    </button>
                                )}

                                {isEditing && (
                                    <button
                                        onClick={disableEditAndLog}
                                        className="bg-emerald-500 w-[120px] flex gap-2 py-1 px-3 items-center rounded-full text-white"
                                    >
                                        <CheckIcon className="w-[18px]" />
                                        <span className="text-xs">پایان ویرایش</span>
                                    </button>
                                )}
                            </>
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
                <div className="bg-[#2155ff9f] text-white rounded-br-full  px-4 mr-auto flex items-center gap-2 justify-center">
                    <ZoomIn className="w-[20px]" />
                    <span className="text-xs">میزان بزرگ نمایی</span>
                    <span className="font-bold">{Math.trunc(zoomLevel)}</span>
                </div>
            </section>
            <HampooshaniMenu zoomLevel={zoomLevel} hampLoading={hampLoading} hampooshaniStatus={hampooshaniStatus} setHampooshaniStatus={setHampooshaniStatus} showExtraPolygons={showExtraPolygons} handleHideExtraPolygons={handleHideExtraPolygons} handleShowExtraPolygons={handleShowExtraPolygons} />
            <MapSearchMenu goToLocation={goToLocation} />
            <MapLayerMenu currentLayerRef={currentLayerRef} layersRef={layersRef} mapRefInstance={mapRefInstance} />
            <NorthMapBtn resetRotation={resetRotation} bearing={bearing} />
            <div className="w-full fixed flex items-center left-0 bottom-[8%] z-[1002]">
                <MapCurrentLocation lat={centerLocation?.lat} lng={centerLocation?.lng} />
            </div>
            <section className="w-full fixed bg-[#ffffff87] flex items-center z-[1002] left-0 bottom-0 h-[8%] gap-1 pr-1  justify-between pl-2">
                <div>
                    <button
                        className="rounded-full w-[40px] h-[40px] flex justify-center items-center bg-purple-600"
                        onClick={() => {
                            showUserLocation();
                        }}
                    >
                        <LocateFixed className="w-[20px] text-white shadow-xl" />
                    </button>
                </div>
                <div className="flex gap-1">
                    <CustomButton
                        variant="outlined"
                        round
                        onClick={() => navigate(-1)}
                    >
                        <Undo2 className="w-[20px]" />
                        <span className="text-xs">بازگشت</span>
                    </CustomButton>
                    {hasPolygon && !isEditing && (
                        <CustomButton
                            loading={actionLoading}
                            round
                            onClick={() => showDescModal()}
                        >

                            <span className="text-xs">ثبت مکان</span>
                        </CustomButton>
                    )}
                </div>
            </section>
            {descModalIsOpen && <section className="fixed  w-[100%]  h-[100%] top-0 left-0 bg-[#0000003b] z-[30000] flex justify-center items-center">
                <div className="w-[96%] h-auto bg-white rounded-2xl p-4">
                    <div className=" flex flex-col gap-2 text-sm">


                        <div>مساحت به هکتار: {hectares}</div>
                        <div>نام کشاورز:
                            <CustomTextBox value={fullName} onChange={setFullName} />
                        </div>
                        <div>کد ملی کشاورز:  <CustomTextBox value={nationalCode} onChange={setNationalCode} /></div>
                        <div> شماره بیمه نامه:  <CustomTextBox value={policyId} onChange={setPolicyId} /></div>
                    </div>

                    <CustomTextArea className="mt-2" placeholder="توضیحات خود را وارد کنید" value={description === null ? "" : description} onChange={(value: any) => { setDescription(value) }} />
                    <div className="flex gap-2 justify-end mt-2">
                        <CustomButton onClick={() => setDescModalIsOpen(false)} color="danger" className="mt-2">بستن</CustomButton>
                        <CustomButton loading={actionLoading} onClick={saveToDraft} className="mt-2">ثبت نهایی</CustomButton>

                    </div>
                </div>
            </section>}

        </section>
    );
}
