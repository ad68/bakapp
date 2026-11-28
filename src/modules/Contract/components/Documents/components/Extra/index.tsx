import CustomButton from "@/components/kit/CustomButton"
import useExtra from "./useExtra"

import PageTitle from "@/components/kit/PageTitle"
import TakeDocumentBox from '../TakeDocumentBox'
import CustomWebcam from "@/components/kit/CustomWebcam"



export default function Index({ goToNextStep, goToNextDocumentStep, goToOverview }: any) {
    const { extraImageLoading, handleExtraPicturesSave, imageList, imagesHandleChange, setTakePhotoModalIsOpen, showCameraModal, takePhotoModalIsOpen, rejectStep, setCurrentPictureType } = useExtra({ goToNextStep, goToNextDocumentStep, goToOverview })
    return <>
        <PageTitle size="small" title="مدارک آموزشی ارزیاب (اختیاری)" action={goToOverview} />
        <section className="flex flex-col p-5 rounded-lg gap-1">
            <TakeDocumentBox
                number={1}
                title="رزومه"
                imageList={imageList}
                imageType="personnelResume"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={2}
                title="گواهی سابقه کاری"
                imageList={imageList}
                imageType="personnelLastJob"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={3}
                title="مدرک آموزشی 1"
                imageList={imageList}
                imageType="personnelEx1"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={4}
                title="مدرک آموزشی 2"
                imageList={imageList}
                imageType="personnelEx2"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={5}
                title="مدرک آموزشی 3"
                imageList={imageList}
                imageType="personnelEx3"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={6}
                title="مدرک آموزشی 4"
                imageList={imageList}
                imageType="personnelEx4"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />


            <section className="flex  gap-2 mt-4   justify-end w-full">
                <CustomButton color="warning" loading={extraImageLoading} onClick={rejectStep} round>
                    <span>رد شدن</span>
                </CustomButton>
                <CustomButton loading={extraImageLoading} onClick={handleExtraPicturesSave} round>
                    <span>ذخیره</span>
                </CustomButton>

            </section>
        </section>
        {takePhotoModalIsOpen && <CustomWebcam onAcceptPhoto={() => setTakePhotoModalIsOpen(false)} exportPhotoBase64={imagesHandleChange} onClose={() => setTakePhotoModalIsOpen(false)} />}

        {/*  <SlidingModal isOpen={takePhotoModalIsOpen}>
            <TakePhotoModal setTakePhotoModalIsOpen={setTakePhotoModalIsOpen} imagesHandleChange={imagesHandleChange} />
        </SlidingModal> */}



    </>
}
