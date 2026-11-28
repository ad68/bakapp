import { useRef, useState, useEffect } from "react";
import { Camera } from "react-camera-pro";
import type { CameraType } from "react-camera-pro";
import "./camera.css";

export default function CameraUI() {
    const camera = useRef<CameraType | null>(null);
    /*   const videoRef = useRef<HTMLVideoElement | null>(null); */

    const [photos, setPhotos] = useState<string[]>([]);
    const [mode, setMode] = useState<"photo" | "video">("photo");
    const [isFlashOn, setFlashOn] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);

    // اعمال رزولوشن بالا بعد از mount شدن دوربین
    useEffect(() => {
        const applyHighQuality = async () => {
            const videos = document.querySelectorAll("video");
            const video = videos[0] as HTMLVideoElement;
            if (!video) return;

            const stream = video.srcObject as MediaStream;
            if (!stream) return;

            const track = stream.getVideoTracks()[0];
            if (!track) return;

            try {
                await track.applyConstraints({
                    width: { ideal: 1920 },
                    height: { ideal: 1080 },
                    frameRate: { ideal: 30 }
                });
            } catch (err) {
                console.warn("constraint error:", err);
            }
        };

        // کمی صبر می‌کنیم تا دوربین کامل لود بشه
        const timer = setTimeout(applyHighQuality, 1000);
        return () => clearTimeout(timer);
    }, []);

    const takePhoto = () => {
        const shot: any = camera.current?.takePhoto();
        if (shot) setPhotos([shot, ...photos]);
    };
    useEffect(() => {
        const checkCamera = async () => {
            const videos = document.querySelectorAll("video");
            const video = videos[0] as HTMLVideoElement;
            if (!video) return;

            const stream = video.srcObject as MediaStream;
            if (!stream) return;

            const track = stream.getVideoTracks()[0];
            if (!track) return;

            // ببین الان چه تنظیماتی داره
            const settings = track.getSettings();
            console.log("Current settings:", settings);

            // ببین چه قابلیت‌هایی داره
            const capabilities = track.getCapabilities();
            console.log("Capabilities:", capabilities);
        };

        const timer = setTimeout(checkCamera, 1000);
        return () => clearTimeout(timer);
    }, []);
    const downloadPhoto = (img: string) => {
        const link = document.createElement("a");
        link.href = img;
        link.download = `photo-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="camera-ui">

            {preview && (
                <div className="preview-container">
                    <img src={preview} alt="preview" className="preview-image" />
                    <button className="download-btn" onClick={() => downloadPhoto(preview)}>
                        ⬇️ Download
                    </button>
                    <div className="close-preview" onClick={() => setPreview(null)}>
                        ✕
                    </div>
                </div>
            )}

            <Camera
                ref={camera}
                facingMode="environment"
                errorMessages={{
                    noCameraAccessible: "دوربین در دسترس نیست!",
                    permissionDenied: "اجازه دوربین داده نشده!",
                    switchCamera: "امکان تغییر دوربین نیست!",
                }}
            />

            <div className="top-bar">
                <button className="top-btn" onClick={() => {
                    camera.current?.toggleTorch();
                    setFlashOn(v => !v);
                }}>
                    {isFlashOn ? "🔦 On" : "🔦 Off"}
                </button>
                <div className="spacer" />
                <button className="top-btn">⚙️</button>
            </div>

            <div className="modes">
                <span className={mode === "photo" ? "active" : ""} onClick={() => setMode("photo")}>Photo</span>
                <span className={mode === "video" ? "active" : ""} onClick={() => setMode("video")}>Video</span>
            </div>

            <div className="bottom-bar">
                <div className="thumb" onClick={() => photos[0] && setPreview(photos[0])}>
                    {photos[0] && <img src={photos[0]} alt="thumb" />}
                </div>
                <button className="shoot-btn" onClick={takePhoto} />
                <button className="switch-btn" onClick={() => camera.current?.switchCamera()}>
                    🔄
                </button>
            </div>

        </div>
    );
}
