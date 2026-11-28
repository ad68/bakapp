import { getBase64Extension } from "@/utils/global";

export default function Index({ file }: any) {

    return <>
        {
            file && getBase64Extension(file) === "pdf" && <div className="w-[70px] h-[70px] bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center rounded-3xl font-bold text-white m-auto my-2">PDF</div>
        }
        {
            file && (getBase64Extension(file) === "jpeg" || getBase64Extension(file) === "jpg" || getBase64Extension(file) === "png") && <>
                <img className="w-[80%] m-auto rounded-[20px]" src={file} />
            </>
        }
    </>
}
