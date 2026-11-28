import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import { CheckIcon, DeleteIcon, Edit2Icon, LocateFixed, MapPinPlus, RocketIcon, Undo2, ZoomIn } from "lucide-react";
import type { AddPolyGonProp } from "./mapBox.types";
import CustomButton from "@/components/kit/CustomButton";
import HampooshaniMenu from "./components/HampooshaniMenu";
import MapSearchMenu from "@/components/kit/MapSearchMenu";
import MapLayerMenu from "@/components/kit/MapLayerMenu";
import useMapBox from "./useMapBox";
import NorthMapBtn from "@/components/kit/NorthMapBtn";
import MapCurrentLocation from "@/components/kit/MapCurrentLocation";
export default function Index({
    defaultPolygon,
    farmLat,
    farmLng,
    zoom
}: AddPolyGonProp) {
    const { mapRef, zoomLevel, goToLocation, resetRotation, hampLoading, bearing, enableEdit, handleShowExtraPolygons, hectares, meter, disableEditAndLog, deleteAll, isStartDrawing, startDrawing, hasPolygon, actionLoading, hampooshaniStatus, isEditing, layersRef, mapRefInstance, setHampooshaniStatus, currentLayerRef, showUserLocation, navigate, locateSubjectItem, showExtraPolygons, handleHideExtraPolygons, centerLocation } = useMapBox({ defaultPolygon: defaultPolygon, zoom: zoom, farmLat: farmLat, farmLng: farmLng })
    return (
        <section className="relative z-[1001] w-full h-full">
            <section ref={mapRef} className="h-[100%]  w-full gap-1" />
            {<section className="fixed  z-[1002] left-0 top-0 h-[12%]  overflow-x-auto w-full flex flex-col ">
                <section className="w-full  bg-[#ffffffc9] py-2 flex justify-between shadow-2xl flex-row items-center gap-1 px-2">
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
            </section>}
            <HampooshaniMenu zoomLevel={zoomLevel} hampLoading={hampLoading} locateSubjectItem={locateSubjectItem} hampooshaniStatus={hampooshaniStatus} setHampooshaniStatus={setHampooshaniStatus} showExtraPolygons={showExtraPolygons} handleHideExtraPolygons={handleHideExtraPolygons} handleShowExtraPolygons={handleShowExtraPolygons} />
            <MapSearchMenu goToLocation={goToLocation} />
            <MapLayerMenu currentLayerRef={currentLayerRef} layersRef={layersRef} mapRefInstance={mapRefInstance} />
            <NorthMapBtn resetRotation={resetRotation} bearing={bearing} />
            <div className="w-full fixed flex items-center left-0 bottom-[8%] z-[1002]">
                <MapCurrentLocation lat={centerLocation?.lat} lng={centerLocation?.lng} />
            </div>
            <section className="w-full fixed bg-[#ffffff60] flex items-center z-[1002] left-0 bottom-0 h-[8%] gap-1 pr-1  justify-between pl-2">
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
                        className="w-[120px]"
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
                            onClick={() => locateSubjectItem()}
                        >

                            <span className="text-xs">ثبت مکان</span>
                        </CustomButton>
                    )}
                </div>
            </section>
        </section>
    );
}
