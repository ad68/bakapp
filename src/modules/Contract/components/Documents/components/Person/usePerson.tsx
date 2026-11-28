import { toastError, toastSuccess } from "@/components/kit/toast"
import { useAxios } from "@/hooks"
import { useAuthStore } from "@/store/authStore"
import { base64ToFile, getBase64Extension } from "@/utils/global"
import { useEffect, useState } from "react"

const usePerson = ({ goToOverview }: any) => {
    const { token } = useAuthStore()
    const initialPictureTypes = [{
        type: "personnelPicture",
        image: undefined
    },
    {
        type: "personnelFrontIdCardPicture",
        image: undefined
    },
    {
        type: "personnelBackIdCardPicture",
        image: undefined
    },
    {
        type: "personnelCertificateFirstPicture",
        image: undefined
    },
    {
        type: "personnelCertificateMaritalPicture",
        image: undefined
    },
    {
        type: "personnelCertificateChildPicture",
        image: undefined
    },
    {
        type: "personnelCertificateExtraPicture",
        image: undefined
    },
    {
        type: "personnelEduCertificatePicture",
        image: undefined
    },
    {
        type: "personnelMilitaryCertificatePicture",
        image: undefined
    },
    {
        type: "personnelCertificateBKPicture",
        image: undefined
    },

        /*  {
             type: "personnelResume",
             image: undefined
         },
         {
             type: "personnelLastJob",
             image: undefined
         },
         {
             type: "personnelEx1",
             image: undefined
         },
         {
             type: "personnelEx2",
             image: undefined
         },
         {
             type: "personnelEx3",
             image: undefined
         },
         {
             type: "personnelEx4",
             image: undefined
         }, */

    ]
    const [takePhotoModalIsOpen, setTakePhotoModalIsOpen] = useState<boolean>(false)
    const [currentPictureType, setCurrentPictureType] = useState<string>()
    const [imageList, setImageList] = useState<any>(initialPictureTypes)
    const [actionLoading, setActionLoading] = useState(false)

    /*   const [listLoading, setListLoading] = useState(false)
      const [nextDisableBtn, setNextDisableBtn] = useState(true)
      const [documentStatus, setDocumentStatus] = useState<"INITIAL_INFORMATION" | "IDENTITY_PHOTOS" | undefined>() */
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
    useEffect(() => {
        console.log('imageList', imageList)
    }, [imageList])
    const logTotalImagesSize = () => {
        const types = [
            "personnelFrontIdCardPicture",
            "personnelBackIdCardPicture",
            "personnelPicture",
            "personnelCertificateFirstPicture",
            "personnelCertificateMaritalPicture",
            "personnelCertificateChildPicture",
            "personnelCertificateExtraPicture",
            "personnelEduCertificatePicture",
            "personnelMilitaryCertificatePicture",
            "personnelCertificateBKPicture"
        ]

        let totalSize = 0

        types.forEach((type) => {
            const file = generateFile(type)
            if (file) {
                console.log(type, (file.size / 1024 / 1024).toFixed(2), "MB")
                totalSize += file.size
            }
        })

        console.log("Total size:", (totalSize / 1024 / 1024).toFixed(2), "MB")
    }
    const handlePersonPicturesSave = () => {
        if (imageList.some((el: any) => !el.image)) {
            toastError("لطفا تمام تصاویر را تکمیل کنید")
        }
        else {
            logTotalImagesSize()
            setActionLoading(true)
            let formData = new FormData()
            formData.append('token', token ?? "")
            formData.append('personnelFrontIdCardPicture', generateFile("personnelFrontIdCardPicture"))
            formData.append('personnelBackIdCardPicture', generateFile("personnelBackIdCardPicture"))
            formData.append('personnelPicture', generateFile("personnelPicture"))
            formData.append('personnelCertificateFirstPicture', generateFile("personnelCertificateFirstPicture"))
            formData.append('personnelCertificateMaritalPicture', generateFile("personnelCertificateMaritalPicture"))
            formData.append('personnelCertificateChildPicture', generateFile("personnelCertificateChildPicture"))
            formData.append('personnelCertificateExtraPicture', generateFile("personnelCertificateExtraPicture"))
            formData.append('personnelEduCertificatePicture', generateFile("personnelEduCertificatePicture"))
            formData.append('personnelMilitaryCertificatePicture', generateFile("personnelMilitaryCertificatePicture"))
            formData.append('personnelCertificateBKPicture', generateFile("personnelCertificateBKPicture"))
            useAxios.post("/sabka/document/add-doc-personnel", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
                .then(() => {
                    toastSuccess("با موفقیت ذخیره شد.")
                    goToOverview()
                    /* if (res?.data[0].status === "INITIAL_INFORMATION") {
                        setNextDisableBtn(false)
                        setDocumentStatus(res?.data[0].status)
                    }
                    if (res?.data[0].status === "IDENTITY_PHOTOS") {
                        setNextDisableBtn(false);
                        setDocumentStatus(res?.data[0].status);
                    } */

                })
                .finally(() => { setActionLoading(false) })
        }


    }

    /*  const getImageLists = () => {
         setListLoading(true)
         let formData = new FormData();
         formData.append("token", token ?? "")
         useAxios.post("/sabka/document/get-document-by-token", formData, {
             headers: { "Content-Type": "multipart/form-data" },
         }).then(res => {
             let list = res.data;
             console.log('list', list)
             if (res?.data[0].status === "INITIAL_INFORMATION") {
                 setNextDisableBtn(false)
                 setDocumentStatus(res?.data[0].status)
             }
             if (res?.data[0].status === "IDENTITY_PHOTOS") {
                 setNextDisableBtn(false);
                 setDocumentStatus(res?.data[0].status);
             }
             list.forEach((item: any) => {
                 setImageList((prev: any) => prev.map((item1: any) =>
                     item1.type === item.title ? { ...item1, image: item.documentURL } : item1
                 ))
             });
 
         }).finally(() => setListLoading(false))
     } */
    /*    const goToNext = () => {
           if (documentStatus === "INITIAL_INFORMATION") {
               goToNextDocumentStep()
           }
           else if (documentStatus === "IDENTITY_PHOTOS") {
               goToNextStep()
           }
       } */
    /*  useEffect(() => {
         getImageLists()
     }, []) */
    return {

        takePhotoModalIsOpen,
        setTakePhotoModalIsOpen,
        currentPictureType,
        showCameraModal,
        imagesHandleChange,
        imageList,
        handlePersonPicturesSave,
        setCurrentPictureType,
        actionLoading,


    }
}
export default usePerson