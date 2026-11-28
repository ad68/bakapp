import { toastError, toastSuccess } from "@/components/kit/toast"
import { useAxios } from "@/hooks"
import { useAuthStore } from "@/store/authStore"
import { base64ToFile, getBase64Extension } from "@/utils/global"
import { useState } from "react"

const usePartner = ({ goToOverview }: any) => {
    const { token } = useAuthStore()
    const initialPictureTypes = [{
        type: "partnerPersonnelFrontIdCardPicture",
        image: undefined
    },
    {
        type: "partnerPersonnelBackIdCardPicture",
        image: undefined
    },
    {
        type: "partnerPersonnelCertificateFirstPicture",
        image: undefined
    },
    {
        type: "partnerPersonnelCertificateMaritalPicture",
        image: undefined
    },
    {
        type: "partnerPersonnelCertificateChildPicture",
        image: undefined
    },
    {
        type: "partnerPersonnelCertificateExtraPicture",
        image: undefined
    },


    ]
    const [takePhotoModalIsOpen, setTakePhotoModalIsOpen] = useState<boolean>(false)
    const [currentPictureType, setCurrentPictureType] = useState<string>()
    const [imageList, setImageList] = useState<any>(initialPictureTypes)
    const [actionLoading, setActionLoading] = useState(false)


    const showCameraModal = (type: any) => {
        setCurrentPictureType(type)
        setTakePhotoModalIsOpen(true)
    }
    const generateFile = (type: string) => {
        const fileExtension = getBase64Extension(imageList?.find((el: any) => el.type === type)?.image)
        return base64ToFile(imageList?.find((el: any) => el.type === type)?.image, `${type}.${fileExtension}`)
    }

    const imagesHandleChange = (base64: string) => {
        setImageList((prev: any) => prev.map((item: any) =>
            item.type === currentPictureType ? { ...item, image: base64 } : item
        ))
    }
    /*     const getImageLists = () => {
    
            let formData = new FormData();
            formData.append("token", token ?? "")
            useAxios.post("/sabka/document/get-document-by-token", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            }).then(res => {
                let list = res.data;
                console.log('list', list)
    
    
                list.forEach((item: any) => {
                    setImageList((prev: any) => prev.map((item1: any) =>
                        item1.type === item.title ? { ...item1, image: item.documentURL } : item1
                    ))
                });
    
            })
        }
        useEffect(() => {
            getImageLists()
        }, []) */
    const handleSaveImages = () => {

        if (imageList.some((el: any) => !el.image)) {
            toastError("لطفا تمام عکس ها را پرکنید")
        }
        else {
            setActionLoading(true)
            let formData = new FormData()
            formData.append('token', token ?? "")
            formData.append('partnerPersonnelFrontIdCardPicture', generateFile("partnerPersonnelFrontIdCardPicture"))
            formData.append('partnerPersonnelBackIdCardPicture', generateFile("partnerPersonnelBackIdCardPicture"))
            formData.append('partnerPersonnelCertificateFirstPicture', generateFile("partnerPersonnelCertificateFirstPicture"))
            formData.append('partnerPersonnelCertificateMaritalPicture', generateFile("partnerPersonnelCertificateMaritalPicture"))
            formData.append('partnerPersonnelCertificateChildPicture', generateFile("partnerPersonnelCertificateChildPicture"))
            formData.append('partnerPersonnelCertificateExtraPicture', generateFile("partnerPersonnelCertificateExtraPicture"))
            useAxios.post("/sabka/document/add-doc-partner-personnel", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
                .then(() => {
                    /* if (res?.data[0].status === "IDENTITY_PHOTOS") {
                        setNextDisableBtn(false);
                    }; */
                    goToOverview()
                    toastSuccess("با موفقیت ذخیره شد")
                }
                )
                .finally(() => { setActionLoading(false) })
        }


    }

    return {

        takePhotoModalIsOpen,
        setTakePhotoModalIsOpen,
        currentPictureType,
        showCameraModal,
        imagesHandleChange,
        imageList,
        handleSaveImages,
        setCurrentPictureType,
        actionLoading,


    }
}
export default usePartner