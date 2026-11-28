import { useRef, useState, useEffect } from "react";
import "./camera.css";
import { CheckIcon, Flashlight, FlashlightOff, LucideDownload, SwitchCameraIcon, XIcon } from "lucide-react";
import { base64ToFile } from "@/utils/global";

type MyCamera = {
    onClose: () => void,
    exportPhoto?: (photo: any) => void,
    exportPhotoBase64?: (photo: any) => void,
    onAcceptLoading?: boolean,
    onAcceptPhoto?: () => void,
}
export default function CustomWebcam({ onClose, exportPhoto, exportPhotoBase64, onAcceptPhoto, onAcceptLoading }: MyCamera) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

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

    const takePhoto = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas) return;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(video, 0, 0);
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
            console.log('photos', photos[0])
            if (exportPhotoBase64) exportPhotoBase64(photos[0])
            if (exportPhoto) exportPhoto(base64ToFile(photos[0], "camera"))
            setPreview(photos[0])
            /* if (onAcceptPhoto) onAcceptPhoto() */
        }

    }, [photos])
    const downloadPhoto = (img: string) => {
        const link = document.createElement("a");
        link.href = img;
        link.download = `photo-${Date.now()}.jpg`;
        link.click();
    };

    return (
        <div className="camera-ui">
            {preview && (
                <div className="preview-container">
                    <img src={preview} alt="preview" className="preview-image" />
                    <div className="absolute flex justify-center w-full items-center gap-2 bottom-[80px] left-0">
                        <button className="p-2 rounded-full bg-transparent border text-white border-white" onClick={() => downloadPhoto(preview)}>
                            <LucideDownload />
                        </button>
                        <button onClick={() => setPreview(null)} className="p-2 flex border bg-transparent border-red-500 text-red-500  font-bold gap-1 items-center rounded-full">
                            <XIcon />
                            <span>رد</span>
                        </button>
                        <button onClick={onAcceptPhoto} className="p-2 flex border bg-transparent border-green-500 text-green-500  font-bold gap-1 items-center rounded-full">
                            {onAcceptLoading ? <div className="acceptPhotoBtnLoader"></div> : <>
                                <CheckIcon />
                                <span>تایید</span>
                            </>}

                        </button>
                    </div>

                    <div className="close-preview" onClick={() => setPreview(null)}>✕</div>
                </div>
            )}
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
