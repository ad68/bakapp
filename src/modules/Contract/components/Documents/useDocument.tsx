import { scrollToTop } from "@/utils/global"
import { useEffect, useState } from "react"

const useDocument = () => {
    const [documentStep, setDocumentStep] = useState(1)
    const goToNextDocumentStep = () => {
        setDocumentStep(documentStep + 1)
        scrollToTop()
    }
    useEffect(() => {
        console.log('documentStep', documentStep)
    }, [documentStep])
    return {
        documentStep,
        goToNextDocumentStep
    }
}
export default useDocument