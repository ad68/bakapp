import CustomButton from "@/components/kit/CustomButton";
import { CameraIcon } from "lucide-react";
import useTakePhoto from "./useTakePhoto";
import FileViewer from './components/FileViewer'
import { useDeviceType } from "@/hooks";

export default function Index({ showTakePhotoModal, title, description, number, imageList, imageType, imagesHandleChange, setCurrentPictureType }: { showTakePhotoModal: (imageType: string) => void, title: string, description?: string, number: number, imageList: any, imageType: string, imagesHandleChange: (value: string) => void, setCurrentPictureType: (value: string) => void }) {
    const { fileInput, fileHandleClick, fileHandleChange, fileInputKey } = useTakePhoto({ imageType, imagesHandleChange, setCurrentPictureType })
    const { isMobile } = useDeviceType()
    return <div className="bg-slate-50 flex flex-col justify-center rounded-md p-3 relative">
        <div className="w-[30px] h-[30px] absolute bg-primary top-[5px] right-[5px] rounded-full flex justify-center items-center text-white font-bold">{number}</div>
        <span className=" font-bold text-center">{title}</span>
        <p className="text-sm text-center">
            {description}
        </p>
        <FileViewer file={imageList.find((el: any) => el.type === imageType)?.image} />
        {/*  <img className="w-[50%] m-auto rounded-[20px]" src={imageList.find((el: any) => el.type === imageType)?.image} /> */}
        <div className="flex gap-2 items-center mt-2">
            <CustomButton className="w-[180px] m-auto" round color="secondary" onClick={() => showTakePhotoModal(imageType)} >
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
}
