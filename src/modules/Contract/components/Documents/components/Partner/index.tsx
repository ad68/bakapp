import CustomButton from "@/components/kit/CustomButton"
import usePartner from "./usePartner"

import PageTitle from "@/components/kit/PageTitle"
import TakeDocumentBox from '../TakeDocumentBox'
import CustomWebcam from "@/components/kit/CustomWebcam"

export default function Index({ goToOverview }: any) {
    const { actionLoading, imageList, imagesHandleChange, setTakePhotoModalIsOpen, showCameraModal, takePhotoModalIsOpen, handleSaveImages, setCurrentPictureType } = usePartner({ goToOverview })
    return <>
        <PageTitle title="مدارک همسر" action={goToOverview} />
        <section className="flex flex-col p-5 rounded-lg gap-1">
            <TakeDocumentBox
                number={1}
                title="روی کارت ملی"
                imageList={imageList}
                imageType="partnerPersonnelFrontIdCardPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={2}
                title="پشت کارت ملی"
                imageList={imageList}
                imageType="partnerPersonnelBackIdCardPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={3}
                title="صفحه اول شناسنامه"
                imageList={imageList}
                imageType="partnerPersonnelCertificateFirstPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={4}
                title="صفحه ازدواج شناسنامه"
                imageList={imageList}
                imageType="partnerPersonnelCertificateMaritalPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={5}
                title="صفحه فرزندان شناسنامه"
                imageList={imageList}
                imageType="partnerPersonnelCertificateChildPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <TakeDocumentBox
                number={6}
                title="صفحه توضیحات شناسنامه"
                imageList={imageList}
                imageType="partnerPersonnelCertificateExtraPicture"
                showTakePhotoModal={showCameraModal}
                imagesHandleChange={imagesHandleChange}
                setCurrentPictureType={setCurrentPictureType}
            />
            <section className="flex gap-2 mt-4 justify-end w-full">
                <CustomButton loading={actionLoading} onClick={handleSaveImages} round>
                    <span>ثبت</span>
                </CustomButton>
            </section>
        </section>
        {takePhotoModalIsOpen && <CustomWebcam onAcceptPhoto={() => setTakePhotoModalIsOpen(false)} exportPhotoBase64={imagesHandleChange} onClose={() => setTakePhotoModalIsOpen(false)} />}

        {/* <SlidingModal isOpen={takePhotoModalIsOpen}>
            <TakePhotoModal setTakePhotoModalIsOpen={setTakePhotoModalIsOpen} imagesHandleChange={imagesHandleChange} />
        </SlidingModal> */}
    </>
}
