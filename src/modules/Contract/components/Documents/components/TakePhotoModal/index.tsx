import CustomButton from "@/components/kit/CustomButton";

import { SwitchCameraIcon, Undo2Icon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";

export default function WebcamWithWatermark({ setTakePhotoModalIsOpen, imagesHandleChange }: any) {
    const webcamRef = useRef<Webcam>(null);
    const [cameraMode, setCameraMode] = useState("environment")
    const [imgSrc, setImgSrc] = useState<any>();
    const capture = useCallback(() => {
        const imageSrc = webcamRef?.current?.getScreenshot();
        setImgSrc(imageSrc);
    }, []);
    const savePicture = () => {
        imagesHandleChange(imgSrc);
        setTakePhotoModalIsOpen(false)
    }
    useEffect(() => {
        console.log("imageSrc", imgSrc)
    }, [imgSrc])
    return (
        <div className="relative w-full h-screen flex flex-col  items-center">
            {!imgSrc && <div className="absolute flex flex-col items-center gap-2  right-[20px] top-[30px] z-50">
                <button onClick={() => setCameraMode(cameraMode === "user" ? "environment" : "user")} className="w-[40px] h-[40px] flex bg-slate-100  rounded-full justify-center items-center">
                    <SwitchCameraIcon className="text-red-500 w-[20px]" />
                </button>

            </div>}

            {!imgSrc && (
                <Webcam
                    ref={webcamRef}
                    audio={false}
                    mirrored={false}
                    screenshotQuality={1}
                    screenshotFormat="image/png"
                    videoConstraints={{
                        facingMode: cameraMode,
                        width: { ideal: 1920 },
                        height: { ideal: 1080 },
                    }}
                    style={{
                        width: '95%',
                        marginTop: "20px",
                        borderRadius: "20px",
                    }}

                />
            )}
            {imgSrc && (
                <div style={{ marginTop: 20 }}>
                    <img className="w-[95%] m-auto rounded-[20px]" src={imgSrc} alt="Captured with watermark" />
                </div>
            )}
            <div className="flex gap-[4px] relative w-full justify-center items-center mt-[20px]">
                {!imgSrc && <>
                    <div className="relative flex w-[100px] h-[100px]">
                        <button onClick={capture} className="w-[70px] h-[70px] flex justify-center items-center absolute top-[6px] right-[6px] bg-slate-500 border-[4px] border-slate-200 rounded-full" >
                            {/*  <ApertureIcon className="text-white" /> */}
                        </button>
                        {/* {isLoading && <div className="absolute right-0 top-0">
                            <span className="cameraLoader"></span>
                        </div>} */}
                        <span className="text-[14px] absolute bottom-0 mr-1 font-bold">گرفتن عکس</span>
                    </div>


                </>}
            </div>
            <div className="px-3 w-full">
                <div className="flex gap-2 px-4 mt-5   border-t justify-end py-2">
                    <CustomButton
                        type="button"
                        onClick={() => setTakePhotoModalIsOpen(false)}
                        variant="outlined"
                        round
                    >
                        <span className="text-xs">بازگشت</span>
                        <Undo2Icon className="w-[20px]" />
                    </CustomButton>
                    {imgSrc && <CustomButton color="danger" round onClick={() => setImgSrc(null)}>
                        <span className="text-xs">عکاسی مجدد</span>

                    </CustomButton>}



                    {imgSrc && <CustomButton /* loading={saveLoading}  */ onClick={savePicture} round className="w-[150px]">
                        <span className="text-xs">ذخیره</span>

                    </CustomButton>}

                </div>
            </div>

        </div>
    );
}


