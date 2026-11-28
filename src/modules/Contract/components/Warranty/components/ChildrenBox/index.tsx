import CustomButton from "@/components/kit/CustomButton"
import useChildrenBox from "./useChildrenBox"
import { CameraIcon } from "lucide-react"

import FileViewer from '../FileViewer'
import { useDeviceType } from "@/hooks"
import CustomWebcam from "@/components/kit/CustomWebcam"

export default function Index({ goToOverview, child, imageTitle, imageList }: any) {
    const { actionLoading, currentImage, imagesHandleChange, setTakePhotoModalIsOpen, showCameraModal, takePhotoModalIsOpen, handleSaveImages, btnDisable, fileInput, fileInputKey, fileHandleChange, fileHandleClick } = useChildrenBox({ goToOverview, child, imageTitle, imageList })
    const { isMobile } = useDeviceType()
    return <>
        <section className="bg-slate-50  shadow-md p-3 rounded-lg mt-5">
            <section>
                <span className="text-primary font-bold text-lg">مدارک فرزند {child}</span>
            </section>
            <section className="flex flex-col justify-between gap-2 mt-2">
                <div className="flex flex-col justify-center rounded-md p-3">
                    <span className="font-bold text-center">صفحه اول شناسنامه</span>
                    <FileViewer file={currentImage} />
                    <div className="flex gap-2 items-center mt-2">
                        <CustomButton className="w-[180px] m-auto" round color="secondary" onClick={() => showCameraModal()} >
                            <CameraIcon className="w-[18px]" />
                            <span className="font-light text-sm">گرفتن عکس با دوربین</span>
                        </CustomButton>
                        <input accept={isMobile ? ".gpx,.kml" : "*/*"} key={fileInputKey} onChange={fileHandleChange} ref={fileInput} type="file" className="hidden" />
                        <CustomButton onClick={fileHandleClick} color="warning" round>
                            <span className="font-light text-sm">
                                انتخاب فایل
                            </span>
                        </CustomButton>
                    </div>
                </div>
            </section>
            <section className="flex  gap-2 mt-4 justify-end w-full">
                <CustomButton disabled={btnDisable} loading={actionLoading} onClick={handleSaveImages} round>
                    <span>ثبت</span>
                </CustomButton>
            </section>
        </section>
        {takePhotoModalIsOpen && <CustomWebcam onAcceptPhoto={() => setTakePhotoModalIsOpen(false)} exportPhotoBase64={imagesHandleChange} onClose={() => setTakePhotoModalIsOpen(false)} />}
        {/*  
        <SlidingModal isOpen={takePhotoModalIsOpen}>
            <TakePhotoModal setTakePhotoModalIsOpen={setTakePhotoModalIsOpen} imagesHandleChange={imagesHandleChange} />
        </SlidingModal> */}
    </>
}
