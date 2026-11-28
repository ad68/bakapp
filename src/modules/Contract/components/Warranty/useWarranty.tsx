import { toastError, toastSuccess } from "@/components/kit/toast";
import { useAxios } from "@/hooks";
import { useAuthStore } from "@/store/authStore";
import { base64ToFile, convertToBase64, getBase64Extension } from "@/utils/global";
import { useRef, useState } from "react"

const useWarranty = ({ goToOverview }: any) => {
    const fileInput = useRef<any>(0)
    const { token } = useAuthStore()
    const [fileInputKey, setFileInputKey] = useState<any>(0);
    const [takePhotoModalIsOpen, setTakePhotoModalIsOpen] = useState<boolean>(false)
    const [actionLoading, setActionLoading] = useState(false)
    const [btnDisable, setBtnDisable] = useState(false)
    const [currentImage, setCurrentImage] = useState<any>()
    const fileHandleChange = async (e: any) => {
        setFileInputKey((prev: any) => prev + 1)
        const base64: any = await convertToBase64(e.target.files[0])
        imagesHandleChange(base64)
    }
    const showCameraModal = () => {
        setTakePhotoModalIsOpen(true)
    }
    const generateFile = (type: string) => {
        const fileExtension = getBase64Extension(currentImage)
        return base64ToFile(currentImage, `${type}.${fileExtension}`)
    }
    const handleSaveImages = () => {
        if (!currentImage) {
            toastError("لطفا عکس را انتخاب کنید")
        }
        else {
            setActionLoading(true)
            let formData = new FormData()
            formData.append('token', token ?? "")
            formData.append('warranty', generateFile("warranty"))
            console.log('generateFile("warranty")', generateFile("warranty"))
            console.log('token', token)

            useAxios.post("/sabka/document/add-doc-warranty", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
                .then(() => {
                    setBtnDisable(true)
                    toastSuccess("با موفقیت ذخیره شد")
                    goToOverview()
                }
                )
                .finally(() => { setActionLoading(false) })
        }


    }
    const imagesHandleChange = (base64: string) => {
        setCurrentImage(base64)
    }
    const fileHandleClick = () => {

        if (fileInput.current) {
            fileInput.current.click()
        }
    }
    return {
        fileInput,
        fileHandleClick,
        fileInputKey,
        fileHandleChange,
        takePhotoModalIsOpen,
        setTakePhotoModalIsOpen,
        showCameraModal,
        btnDisable,
        setBtnDisable,
        imagesHandleChange,
        currentImage,
        handleSaveImages,
        actionLoading
    }
}
export default useWarranty