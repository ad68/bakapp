import { convertToBase64 } from '@/utils/global'
import { useRef, useState } from 'react'

const useTakePhoto = ({ imageType, imagesHandleChange, setCurrentPictureType }: any) => {
    const fileInput = useRef<any>(0)
    const [fileInputKey, setFileInputKey] = useState<any>(0);
    const fileHandleClick = () => {
        setCurrentPictureType(imageType)
        if (fileInput.current) {
            fileInput.current.click()
        }
    }
    const fileHandleChange = async (e: any) => {
        setFileInputKey((prev: any) => prev + 1)
        const base64 = await convertToBase64(e.target.files[0])
        imagesHandleChange(base64)
    }
    return {
        fileInput,
        fileHandleClick,
        fileHandleChange,
        fileInputKey
    }
}
export default useTakePhoto