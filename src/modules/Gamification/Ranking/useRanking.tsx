import { useState } from "react"

const useRanking = () => {
    const [activeTab, setActiveTab] = useState<number>(1)
    return {
        activeTab,
        setActiveTab
    }
}
export default useRanking