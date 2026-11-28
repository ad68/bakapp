import { useAxiosWithToken } from "@/hooks"
import { useNegotiationStore } from "@/store/negotiationStore"
import { scrollToTop } from "@/utils/global"
import { useEffect, useState } from "react"

const useContract = () => {
    const [currentStep, setCurrentStep] = useState<number>(1)
    const [contractStep, setContractStep] = useState(1)
    const [documentStep, setDocumentStep] = useState(1)
    const { employee } = useNegotiationStore()
    const goToNextDocumentStep = () => {
        setDocumentStep(2)
        scrollToTop()
    }
    const goToExtraStep = () => {
        setDocumentStep(2)
        scrollToTop()
    }
    const goToPartnerStep = () => {
        setDocumentStep(3)
        scrollToTop()
    }
    const goToChildrenStep = () => {
        setDocumentStep(4)
        scrollToTop()
    }
    const [loading, setLoading] = useState(false)
    const [basicInfo, setBasicInfo] = useState<any>()
    /*  const { employee } = useNegotiationStore() */
    const { setEmployee } = useNegotiationStore()
    const getContractInfo = () => {
        setLoading(true)
        useAxiosWithToken.post("/sabka/personal-info/search-by-token").then(res => {
            setEmployee(res.data)
        }).finally(() => setLoading(false))
    }
    useEffect(() => {
        if (employee?.verify) {
            setContractStep(2)
        }
    }, [employee])
    const goToOverview = () => {
        setContractStep(2)
        getContractInfo()
    }
    useEffect(() => {
        getContractInfo()
    }, [])

    const goToNextStep = () => {
        setCurrentStep(currentStep + 1)
    }
    const goToJobStep = () => {
        setCurrentStep(2)
    }
    const goToChildStep = () => {
        setCurrentStep(5)
    }

    /*   useEffect(() => {
          if (employee?.personalInfoStatus === "INITIAL_INFORMATION") {
              setCurrentStep(3)
          }
          else if (employee?.personalInfoStatus === "IDENTITY_PHOTOS") {
              setCurrentStep(4)
          }
          else if (employee?.personalInfoStatus === "DIGITAL_CONTRACT") {
              setCurrentStep(5)
          }
      }, [employee]) */
    useEffect(() => {
        scrollToTop()
    }, [currentStep])
    useEffect(() => {
        console.log('basicInfo', basicInfo)
    }, [basicInfo])
    return {
        currentStep,
        setCurrentStep,
        goToNextStep,
        setBasicInfo,
        basicInfo,
        contractStep,
        setContractStep,
        documentStep,
        goToNextDocumentStep,
        loading,
        goToOverview,
        setDocumentStep,
        goToJobStep,
        goToChildStep,
        goToChildrenStep,
        goToExtraStep,
        goToPartnerStep,
        getContractInfo
    }
}
export default useContract