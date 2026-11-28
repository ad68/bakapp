import { toastError, toastSuccess } from "@/components/kit/toast"
import { useAxios } from "@/hooks"
import { useAuthStore } from "@/store/authStore"
import { useNegotiationStore } from "@/store/negotiationStore"
import { base64ToFile, convertToBase64, getBase64Extension } from "@/utils/global"
import { useEffect, useRef, useState } from "react"
const useChildrenBox = ({ goToOverview, child, imageTitle, imageList }: any) => {
    const { token } = useAuthStore()
    const { employee } = useNegotiationStore()
    const [takePhotoModalIsOpen, setTakePhotoModalIsOpen] = useState<boolean>(false)
    const [btnDisable, setBtnDisable] = useState(false)
    const [currentImage, setCurrentImage] = useState<any>()
    const [actionLoading, setActionLoading] = useState(false)
    const fileInput = useRef<any>(0)
    const [fileInputKey, setFileInputKey] = useState<any>(0);
    const showCameraModal = () => {
        setTakePhotoModalIsOpen(true)
    }
    const generateFile = (type: string) => {
        const fileExtension = getBase64Extension(currentImage)
        return base64ToFile(currentImage, `${type}.${fileExtension}`)
    }
    const imagesHandleChange = (base64: string) => {
        setCurrentImage(base64)
    }
    const getImageLists = () => {
        setCurrentImage(imageList?.find((el: any) => el?.title === imageTitle)?.documentURL)
    }
    useEffect(() => {
        getImageLists()
    }, [imageList])
    const handleSaveImages = () => {
        if (!currentImage) {
            toastError("لطفا عکس را انتخاب کنید")
        }
        else {
            setActionLoading(true)
            let formData = new FormData()
            formData.append('token', token ?? "")
            formData.append('child', child)
            formData.append('childPersonnelCertificateFirstPicture', generateFile("childPersonnelCertificateFirstPicture"))
            useAxios.post("/sabka/document/add-doc-children-personnel", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
                .then(() => {
                    setBtnDisable(true)
                    toastSuccess("با موفقیت ذخیره شد")
                    if (employee?.numberChildren === child) {
                        goToOverview()
                    }
                }
                )
                .finally(() => { setActionLoading(false) })
        }


    }
    const fileHandleClick = () => {

        if (fileInput.current) {
            fileInput.current.click()
        }
    }
    const fileHandleChange = async (e: any) => {
        setFileInputKey((prev: any) => prev + 1)
        const base64: any = await convertToBase64(e.target.files[0])
        imagesHandleChange(base64)
    }
    return {
        takePhotoModalIsOpen,
        setTakePhotoModalIsOpen,
        showCameraModal,
        imagesHandleChange,
        currentImage,
        handleSaveImages,
        actionLoading,
        btnDisable,
        fileInput,
        fileInputKey,
        fileHandleClick,
        fileHandleChange
    }
}
export default useChildrenBox