import { useEffect, useState } from "react"

export default function Index() {
    const [selectedFile, setSelectedFile] = useState(false)
    const [previewUrl, setPreviewUrl] = useState<any>()
    const fileHandleChange = (e: any) => {
        setSelectedFile(e.target.files[0])
        setPreviewUrl(URL.createObjectURL(e.target.files[0]));
        useEffect(() => {
            console.log('selectedFile', selectedFile)
        }, [])
    }

    return <>
        <img src={previewUrl} />
        <input type="file" onChange={fileHandleChange} capture />
    </>
}
