import { toastSuccess } from "@/components/kit/toast"
import { useAxios } from "@/hooks"
import { useAuthStore } from "@/store/authStore"
import { base64ToFile, getBase64Extension } from "@/utils/global"
import { useEffect, useState } from "react"

const useExtra = ({ goToOverview }: any) => {
    const { token } = useAuthStore()
    const initialPictureTypes = [
        {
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
        },
    ]
    const [takePhotoModalIsOpen, setTakePhotoModalIsOpen] = useState<boolean>(false)
    const [currentPictureType, setCurrentPictureType] = useState<string>()
    const [imageList, setImageList] = useState<any>(initialPictureTypes)
    const [extraImageLoading, setExtraImageLoading] = useState(false)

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
    const handleExtraPicturesSave = () => {
        setExtraImageLoading(true)
        let formData = new FormData()
        formData.append('token', token ?? "")
        if (imageList?.find((el: any) => el.type === "personnelResume")?.image) {
            formData.append('personnelResume', generateFile("personnelResume"))

        }
        if (imageList?.find((el: any) => el.type === "personnelLastJob")?.image) {
            formData.append('personnelLastJob', generateFile("personnelLastJob"))
        }
        if (imageList?.find((el: any) => el.type === "personnelEx1")?.image) {

            formData.append('personnelEx1', generateFile("personnelEx1"))
        }
        if (imageList?.find((el: any) => el.type === "personnelEx2")?.image) {
            formData.append('personnelEx2', generateFile("personnelEx2"))

        }
        if (imageList?.find((el: any) => el.type === "personnelEx3")?.image) {

            formData.append('personnelEx3', generateFile("personnelEx3"))
        }
        if (imageList?.find((el: any) => el.type === "personnelEx4")?.image) {
            formData.append('personnelEx4', generateFile("personnelEx4"))
        }
        useAxios.post("/sabka/document/add-extra-doc-personnel", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        })
            .then(() => {
                toastSuccess("با موفقیت ذخیره شد");
                goToOverview()
            })
            .catch().finally(() => setExtraImageLoading(false))
    }
    const rejectStep = () => {
        setExtraImageLoading(true)
        let formData = new FormData()
        formData.append('token', token ?? "")
        useAxios.post("/sabka/document/add-extra-doc-personnel", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        })
            .then(() => {
                toastSuccess("با موفقیت ذخیره شد");
                goToOverview()
            })
            .catch().finally(() => setExtraImageLoading(false))
    }
    /*    const getImageLists = () => {
   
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
    return {
        takePhotoModalIsOpen,
        setTakePhotoModalIsOpen,
        currentPictureType,
        showCameraModal,
        imagesHandleChange,
        imageList,
        handleExtraPicturesSave,
        extraImageLoading,
        rejectStep,
        setCurrentPictureType

    }
}
export default useExtra