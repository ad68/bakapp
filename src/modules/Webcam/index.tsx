import { useEffect, useState } from 'react'
import PureJavaCamera from './PureJavaCamera'
export default function Index() {
    const [base64Photo, setBase64Photo] = useState<any>()
    const [photo, setPhoto] = useState<any>()
    const [isCameraOpen, setIsCameraOpen] = useState(true)
    useEffect(() => {
        console.log('photo', photo)
        console.log('base64Photo', base64Photo)
    }, [base64Photo])
    return <>
        <button onClick={() => setIsCameraOpen(true)}>showCamera</button>
        {isCameraOpen && <PureJavaCamera exportPhoto={setPhoto} exportPhotoBase64={setBase64Photo} onClose={() => { setIsCameraOpen(false) }} />}

    </>
}
