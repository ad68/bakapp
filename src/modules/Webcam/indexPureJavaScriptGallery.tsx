import { useRef, useState, useEffect } from "react";
import "./camera.css";

export default function CameraUI() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const [photos, setPhotos] = useState<string[]>([]);
    const [preview, setPreview] = useState<string | null>(null);
    const [facingMode, setFacingMode] = useState<"environment" | "user">("environment");
    const [isFlashOn, setFlashOn] = useState(false);

    const startCamera = async (facing: "environment" | "user") => {
        // استریم قبلی رو ببند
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
        console.log('preview', preview)
    }, [preview])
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

        // کیفیت 1 = بالاترین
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
                    <button className="download-btn" onClick={() => downloadPhoto(preview)}>
                        ⬇️ Download
                    </button>
                    <div className="close-preview" onClick={() => setPreview(null)}>✕</div>
                </div>
            )}

            <video ref={videoRef} autoPlay playsInline muted className="camera-video bg-black" />
            <canvas ref={canvasRef} style={{ display: "none" }} />

            <div className="top-bar">
                <button className="top-btn" onClick={toggleFlash}>
                    {isFlashOn ? "🔦 On" : "🔦 Off"}
                </button>
                <div className="spacer" />
                <button className="top-btn">⚙️</button>
            </div>

            <div className="bottom-bar">
                <div className="thumb" onClick={() => photos[0] && setPreview(photos[0])}>
                    {photos[0] && <img src={photos[0]} alt="thumb" />}
                </div>
                <button className="shoot-btn" onClick={takePhoto} />
                <button className="switch-btn" onClick={() => setFacingMode(f => f === "environment" ? "user" : "environment")}>
                    🔄
                </button>
            </div>

        </div>
    );
}
