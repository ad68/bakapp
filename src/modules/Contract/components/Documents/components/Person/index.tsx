import CustomButton from "@/components/kit/CustomButton"
import usePerson from "./usePerson"
/* import SlidingModal from "@/components/kit/SlidingModal"
import TakePhotoModal from '../TakePhotoModal' */
import PageTitle from "@/components/kit/PageTitle"
import TakeDocumentBox from '../TakeDocumentBox'
import CustomWebcam from "@/components/kit/CustomWebcam"

export default function Index({ goToNextStep, goToNextDocumentStep, goToOverview }: any) {
    const { actionLoading, handlePersonPicturesSave, imageList, imagesHandleChange, setTakePhotoModalIsOpen, showCameraModal, takePhotoModalIsOpen, setCurrentPictureType } = usePerson({ goToNextStep, goToNextDocumentStep, goToOverview })
    return <>
        <PageTitle title="مدارک خود ارزیاب" action={goToOverview} />
        <section className="p-5 rounded-lg flex flex-col gap-4">
            <TakeDocumentBox
                number={1}
                title="احراز هویت"
                imageList={imageList}
                imageType="personnelPicture"
                description="یک عکس سلفی از خودتان بگیرید"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={2}
                title="روی کارت ملی"
                imageList={imageList}
                imageType="personnelFrontIdCardPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={3}
                title="پشت کارت ملی"
                imageList={imageList}
                imageType="personnelBackIdCardPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={4}
                title="صفحه اول شناسنامه"
                imageList={imageList}
                imageType="personnelCertificateFirstPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={5}
                title="صفحه ازدواج شناسنامه"
                imageList={imageList}
                imageType="personnelCertificateMaritalPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={6}
                title="صفحه فرزندان شناسنامه"
                imageList={imageList}
                imageType="personnelCertificateChildPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={7}
                title="صفحه توضیحات شناسنامه"
                imageList={imageList}
                imageType="personnelCertificateExtraPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={8}
                title="مدرک تحصیلی"
                imageList={imageList}
                imageType="personnelEduCertificatePicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={9}
                title="کارت پایان خدمت"
                imageList={imageList}
                imageType="personnelMilitaryCertificatePicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={10}
                title="پروانه ارزیابی"
                imageList={imageList}
                imageType="personnelCertificateBKPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <section className="flex  bottom-0 gap-2 mt-4 justify-end w-full">
                <CustomButton loading={actionLoading} onClick={handlePersonPicturesSave} round>
                    <span>ثبت</span>
                </CustomButton>
            </section>
        </section>
        {takePhotoModalIsOpen && <CustomWebcam onAcceptPhoto={() => setTakePhotoModalIsOpen(false)} exportPhotoBase64={imagesHandleChange} onClose={() => setTakePhotoModalIsOpen(false)} />}

        {/*  <SlidingModal isOpen={takePhotoModalIsOpen}>
            <TakePhotoModal setTakePhotoModalIsOpen={setTakePhotoModalIsOpen} imagesHandleChange={imagesHandleChange} />
        </SlidingModal> */}
    </>
}
