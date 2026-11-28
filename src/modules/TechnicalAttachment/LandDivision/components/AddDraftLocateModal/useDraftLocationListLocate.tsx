
import { useState } from 'react'



const useDraftLocationListLocate = () => {
    const [activeTab, setActiveTab] = useState(1)
    return {
        activeTab,
        setActiveTab
    }
}
export default useDraftLocationListLocate