import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";
import WKT from "terraformer-wkt-parser";
import * as turf from '@turf/turf';
import { useEffect, useRef, useState } from "react";
import { CheckIcon, DeleteIcon, Edit2Icon, LocateFixed, MapPinPlus, RocketIcon, Undo2 } from "lucide-react";
import type { AddPolyGonProp } from "./addPolygon.types";
import CustomButton from "@/components/kit/CustomButton";
import { normalizeWKTPolygon, WKTToPolygon } from "@/utils/global";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getTile, saveTile } from '@/utils/tileCache';

import { useAuthStore } from "@/store/authStore";
import { MAP_URL } from "@/config/api";
import CustomTextBox from "@/components/kit/CustomTextBox";
import CustomTextArea from "@/components/kit/CustomTextArea";
import { addRecordToDb, initOfflineDb, updateRecordInDb } from "@/lib/indexdb";
import { STORES } from "@/constants/dbEnums";
import { toastError, toastSuccess } from "@/components/kit/toast";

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
}: AddPolyGonProp) {
    const navigation = useNavigate()
    const [searchParams] = useSearchParams()


    const [descModalIsOpen, setDescModalIsOpen] = useState(false)
    const { token } = useAuthStore()
    const draftId = searchParams.get("draftId") ? searchParams.get("draftId") : undefined
    const mapRef = useRef<HTMLDivElement | null>(null);
    const mapRefInstance = useRef<L.Map | null>(null);
    const drawnItemsRef = useRef<L.FeatureGroup>(new L.FeatureGroup());
    const drawControlRef = useRef<L.Control.Draw | null>(null);
    const [formNationalCode, setFormNationalCode] = useState<any>(searchParams.get("nationalCode") ? searchParams.get("nationalCode") : "")
    const [policyId, setPolicyId] = useState<any>(searchParams.get("policyId") ? searchParams.get("policyId") : "")
    const [fullName, setFullName] = useState<any>(searchParams.get("fullName") ? searchParams.get("fullName") : "")
    const [description, setDescription] = useState<string | null>(searchParams.get("description") ? searchParams.get("description") : "")
    const [hasPolygon, setHasPolygon] = useState(false);
    const [isStartDrawing, setIsStartDrawing] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [geoInWkt, setGeoInWkt] = useState<any>()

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
            /*  const baseLayer = new (CachedTileLayer as any)("https://map.optimoai.ir/wmts/gm_layer/gm_grid/{z}/{x}/{y}.png", { */
            const baseLayer = new (CachedTileLayer as any)(MAP_URL, {

                maxZoom: 20,
                subdomains: "0123",
            });
            baseLayer.addTo(map);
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
            map.on("draw:drawvertex", () => {
                if (!drawControlRef.current) return;
                const polygonHandler = (drawControlRef.current as any)._toolbars.draw._modes.polygon.handler;
                const pointsCount = polygonHandler._markers?.length || 0;

                if (pointsCount === 3) {
                    polygonHandler.completeShape();
                }
            });

            map.on(L.Draw.Event.CREATED, function (event: any) {
                const layer = event.layer;
                drawnItemsRef.current.addLayer(layer);
                updatePolygonState();

                (drawControlRef.current as any)._toolbars.edit._modes.edit.handler.enable();
                setIsEditing(true);
            });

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
        const polygonHandler = (newDrawControl as any)._toolbars.draw._modes.polygon.handler;
        polygonHandler.enable();
        setIsStartDrawing(true);
    };
    const createDraft = async () => {
        const params = {
            policyId: Number(policyId),
            fullName: fullName,
            nationalCode: formNationalCode,
            geoInWkt: normalizeWKTPolygon(geoInWkt),
            description: description,
            squareMeter: meter,
            hectare: hectares,
            token: token,
        }
        console.log('params', params)
        const db = await initOfflineDb()
        try {
            await addRecordToDb(db, STORES.AllDrafts, params);
            toastSuccess("با موفقیت ذخیره شد");
            navigation("/offline/draft-location-list")
        }
        catch (err: unknown) {
            console.log(err)
            toastError("خطا در ذخیره اطلاعات")
        }
    }
    const editDraft = async () => {

        const params = {
            policyId: Number(policyId),
            fullName: fullName,
            nationalCode: formNationalCode,
            geoInWkt: normalizeWKTPolygon(geoInWkt),
            description: description,
            squareMeter: meter,
            hectare: hectares,
            token: token,
            draftId: Number(draftId),
        }
        console.log('params', params)
        const db = await initOfflineDb()
        try {
            await updateRecordInDb(db, STORES.AllDrafts, params);
            toastSuccess("با موفقیت ذخیره شد");
            navigation("/offline/draft-location-list")
        }
        catch (err: unknown) {
            console.log(err)
            toastError("خطا در ذخیره اطلاعات")
        }
    }
    const saveToDraft = () => {
        if (draftId) {
            editDraft()
        }
        else {
            createDraft()
        }
    }
    const showDescModal = () => {
        setDescModalIsOpen(true)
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

    useEffect(() => {
        console.log("geoInnnnn", geoInWkt)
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
            </section>
            {descModalIsOpen && <section className="fixed  w-[100%]  h-[100%] top-0 left-0 bg-[#0000003b] z-[30000] flex justify-center items-center">
                <div className="w-[96%] h-auto bg-white rounded-2xl p-4">
                    <div className=" flex flex-col gap-2 text-sm">


                        <div>مساحت به هکتار: {hectares}</div>
                        <div>نام کشاورز:
                            <CustomTextBox value={fullName} onChange={setFullName} />
                        </div>
                        <div>کد ملی کشاورز:  <CustomTextBox value={formNationalCode} onChange={setFormNationalCode} /></div>
                        <div> شماره بیمه نامه:  <CustomTextBox value={policyId} onChange={setPolicyId} /></div>
                    </div>

                    <CustomTextArea className="mt-2" placeholder="توضیحات خود را وارد کنید" value={description === null ? "" : description} onChange={(value: any) => { setDescription(value) }} />
                    <div className="flex gap-2 justify-end mt-2">
                        <CustomButton onClick={() => setDescModalIsOpen(false)} color="danger" className="mt-2">بستن</CustomButton>
                        <CustomButton onClick={saveToDraft} className="mt-2">ثبت نهایی</CustomButton>

                    </div>
                </div>
            </section>}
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
                            round
                            onClick={showDescModal}
                        >

                            <span className="text-xs">ثبت مکان</span>
                        </CustomButton>
                    )}
                </div>
            </section>
        </section>
    );
}





