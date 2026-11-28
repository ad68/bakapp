import { useRef, useState, useEffect } from "react";
import "./camera.css";
import { CheckIcon, Flashlight, FlashlightOff, LucideDownload, SwitchCameraIcon, XIcon } from "lucide-react";
import { base64ToFile } from "@/utils/global";
import { useAxiosWithToken } from "@/hooks";
import { toastSuccess } from "../toast";
import { useSearchParams } from "react-router-dom";

import CustomTextBox from "../CustomTextBox";
import CustomButton from "../CustomButton";
import ListLoader from "../ListLoader";

type MyCamera = {
    onClose: () => void,
    onAcceptPhoto?: () => void,
}
export default function CustomWebcam({ onClose, onAcceptPhoto }: MyCamera) {
    const [searchParams] = useSearchParams()
    const reviewId = searchParams.get("reviewId")
    const subjectId = searchParams.get("subjectId")
    const [imageName, setImageName] = useState<string>()
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const [saveLoading, setSaveLoading] = useState(false)
    const [cameraFile, setCameraFile] = useState<any>()
    const [_, setCameraBase64] = useState<any>()
    const [gpsLoading, setGpsLoading] = useState(false);

    const [photos, setPhotos] = useState<string[]>([]);
    const [preview, setPreview] = useState<string | null>(null);
    const [facingMode, setFacingMode] = useState<"environment" | "user">("environment");
    const [isFlashOn, setFlashOn] = useState(false);

    const startCamera = async (facing: "environment" | "user") => {
        streamRef.current?.getTracks().forEach(t => t.stop());
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: facing,
                width: { ideal: 1280 },
                height: { ideal: 960 },
                frameRate: { ideal: 30 },
            }
        });

        streamRef.current = stream;
        if (videoRef.current) {
            videoRef.current.srcObject = stream;
        }
    };

    useEffect(() => {
        startCamera(facingMode);
        return () => streamRef.current?.getTracks().forEach(t => t.stop());
    }, [facingMode]);

    /*     const takePhoto = () => {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            if (!video || !canvas) return;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext("2d");
            ctx?.drawImage(video, 0, 0);
            const shot = canvas.toDataURL("image/jpeg", 1);
            setPhotos(prev => [shot, ...prev]);
        }; */
    const takePhoto = async () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas) return;
        // -------- GPS LOADING STATE --------
        setGpsLoading(true);
        // ----------- GET GPS POSITION ------------
        const getLocation = () =>
            new Promise<{ lat?: number; lng?: number }>((resolve) => {
                if (!navigator.geolocation) {
                    setGpsLoading(false);
                    return resolve({});
                }

                navigator.geolocation.getCurrentPosition(
                    (pos) => {
                        setGpsLoading(false);
                        resolve({
                            lat: pos.coords.latitude,
                            lng: pos.coords.longitude,
                        });
                    },
                    () => {
                        setGpsLoading(false);
                        resolve({})
                    },
                    { enableHighAccuracy: true, timeout: 5000 }
                );
            });

        const gps = await getLocation();

        const gpsText = gps.lat && gps.lng
            ? `GPS: ${gps.lat.toFixed(6)}, ${gps.lng.toFixed(6)}`
            : "GPS: موقعیت در دسترس نیست";

        // ---------- CANVAS ----------
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.drawImage(video, 0, 0);

        // ---------- Create watermark text ----------
        const now = new Date();
        const dateTime = now.toLocaleString("fa-IR");

        const fontSize = Math.max(24, canvas.width * 0.03);
        const padding = 20;
        const lineHeight = fontSize + 10;

        // height of background bar
        const boxHeight = lineHeight + padding * 2;

        // -------- BACKGROUND BAR --------
        ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
        ctx.fillRect(0, canvas.height - boxHeight, canvas.width, boxHeight);

        // -------- TEXT STYLES --------
        ctx.font = `${fontSize}px Arial`;
        ctx.textBaseline = "middle";
        ctx.fillStyle = "white";

        const barY = canvas.height - boxHeight / 2;

        // -------- LEFT SIDE TEXT (Date/Time) --------
        ctx.textAlign = "left";
        ctx.fillText(dateTime, padding, barY);

        // -------- RIGHT SIDE TEXT (GPS) --------
        ctx.textAlign = "right";
        ctx.fillText(gpsText, canvas.width - padding, barY);

        // ---------- EXPORT ----------
        const shot = canvas.toDataURL("image/jpeg", 1);
        setPhotos(prev => [shot, ...prev]);
    };
    const toggleFlash = async () => {
        const track = streamRef.current?.getVideoTracks()[0];
        if (!track) return;
        try {
            // @ts-ignore
            await track.applyConstraints({ advanced: [{ torch: !isFlashOn }] });
            setFlashOn(v => !v);
        } catch {
            console.warn("Flash not supported");
        }
    };
    useEffect(() => {
        if (photos.length > 0) {
            setCameraBase64(photos[0])
            setCameraFile(base64ToFile(photos[0], "camera"))
            setPreview(photos[0])
        }

    }, [photos])
    const downloadPhoto = (img: string) => {
        const link = document.createElement("a");
        link.href = img;
        link.download = `photo-${Date.now()}.jpg`;
        link.click();
    };
    const savePicture = () => {

        setSaveLoading(true)
        let formData = new FormData()
        formData.append('reviewId', reviewId ? reviewId : "")
        formData.append('subjectId', subjectId ? subjectId : "")
        formData.append('title', imageName ? imageName : "camera-document")
        formData.append('name', "camera-document.jpeg")
        formData.append('file', cameraFile)
        useAxiosWithToken.post("/sabka/technical/annex/add/subject-file", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        })
            .then(() => {
                toastSuccess("سند شما با موفقیت بارگذاری شد")
                onClose();
                onAcceptPhoto && onAcceptPhoto()
            }
            )
            .finally(() => setSaveLoading(false))
    }
    useEffect(() => {
        console.log('cameraFile', cameraFile)
    }, [cameraFile])
    return (
        <div className="camera-ui">
            {preview && (
                <div className="fixed w-full h-full bg-black flex flex-col gap-8 justify-center items-center z-[9999]">
                    <img src={preview} className="w-[800px] max-w-full" />
                    <div className=" bottom-[80px] left-0  flex flex-col items-center w-full gap-4 justify-center">
                        <CustomTextBox placeholder="لطفا نام فایل را وارد کنید" className="w-[250px]" value={imageName} onChange={setImageName} />
                        <div className=" flex justify-center w-full items-center gap-2 ">
                            <button className="p-2 rounded-full bg-transparent border text-white border-white" onClick={() => downloadPhoto(preview)}>
                                <LucideDownload />
                            </button>
                            <CustomButton color="danger" round onClick={() => setPreview(null)}>
                                <XIcon />
                                <span>رد</span>
                            </CustomButton>
                            <CustomButton round onClick={savePicture} >
                                {saveLoading ? <div className="acceptPhotoBtnLoader"></div> : <>
                                    <CheckIcon />
                                    <span>تایید</span>
                                </>}

                            </CustomButton>
                        </div>
                    </div>


                    <div className="close-preview" onClick={() => setPreview(null)}>✕</div>
                </div>
            )}
            {gpsLoading && <section className="fixed flex flex-col gap-2 w-full h-full bg-[#000000d0] z-10  justify-center items-center">
                <div className="text-white font-bold">
                    لطفا چند لحظه صبر کنید
                </div>
                <ListLoader color="light" />

            </section>}
            <video
                ref={videoRef} autoPlay playsInline muted className="camera-video bg-black" />

            <canvas ref={canvasRef} style={{ display: "none" }} />

            <div className="top-bar">
                <button className="top-btn" onClick={toggleFlash}>
                    {isFlashOn ? <Flashlight /> : <FlashlightOff />}
                </button>
                <div className="spacer" />
                {/* <div className="thumb" onClick={() => photos[0] && setPreview(photos[0])}>
                    {photos[0] && <img src={photos[0]} alt="thumb" />}
                </div> */}
            </div>

            <div className="bottom-bar">
                <button className="switch-btn" onClick={() => setFacingMode(f => f === "environment" ? "user" : "environment")}>
                    <SwitchCameraIcon size={27} />
                </button>
                {/*  <button className="shoot-btn" onClick={takePhoto} /> */}
                <button onClick={takePhoto} className="w-[70px] h-[70px] bg-white rounded-full flex justify-center items-center">
                    <div className="border-[4px] border-black w-[62px] h-[62px] rounded-full"></div>
                </button>
                <button className="switch-btn" onClick={onClose}>
                    <XIcon size={30} />
                </button>
            </div>

        </div>
    );
}
