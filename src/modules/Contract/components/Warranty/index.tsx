import CustomButton from "@/components/kit/CustomButton";
import PageTitle from "@/components/kit/PageTitle";
import { useDeviceType } from "@/hooks";
import { CameraIcon, Info } from "lucide-react";
import useWarranty from "./useWarranty";
import CustomWebcam from "@/components/kit/CustomWebcam";

import FileViewer from './components/FileViewer'
export default function Index({ goToOverview }: any) {
    const { isMobile } = useDeviceType()
    const { fileInput, fileHandleClick, actionLoading, fileHandleChange, fileInputKey, showCameraModal, currentImage, handleSaveImages, takePhotoModalIsOpen, setTakePhotoModalIsOpen, btnDisable, imagesHandleChange } = useWarranty({ goToOverview })
    return <>
        <PageTitle title="بارگزاری ضمانتنامه (چک یا سفته)" size="small" action={goToOverview} />
        <div className="flex my-5 mx-5 rounded-lg bg-slate-100 gap-2 text-justify items-start p-4">
            <Info size={20} className="flex-none text-red-500" />
            <p className="text-slate-700 font-semibold text-sm">
                ارزیاب عزیز،
                <br />
                قرارداد شما توسط کارشناس مربوطه تأیید شده است. لطفاً جهت انجام مراحل بعدی با مدیریت شعب ایرانیان پوشش در استان خود هماهنگ نمایید. اصل ضمانت‌نامه را نزد ایشان برده و در همان‌جا تکمیل کنید. پس از تأیید نهایی توسط مدیریت شعبه ایرانیان پوشش نسخه تأییدشده را در این مرحله بارگذاری نمایید.
            </p>
        </div>
        <section className="bg-slate-50  shadow-md p-3 rounded-lg mt-5 mx-5">

            <section className="flex flex-col justify-center gap-2 mt-2">
                <div className="flex flex-col justify-center rounded-md p-3">
                    <span className="font-bold text-center">سفته یا چک</span>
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
                <CustomButton onClick={handleSaveImages} loading={actionLoading} disabled={btnDisable} round>
                    <span>ثبت</span>
                </CustomButton>
            </section>
        </section>
        {takePhotoModalIsOpen && <CustomWebcam onAcceptPhoto={() => setTakePhotoModalIsOpen(false)} exportPhotoBase64={imagesHandleChange} onClose={() => setTakePhotoModalIsOpen(false)} />}
    </>
}
