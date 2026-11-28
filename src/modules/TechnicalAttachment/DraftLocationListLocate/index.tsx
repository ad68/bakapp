
import PageTitle from "@/components/kit/PageTitle";

import useDraftLocationListLocate from "./useDraftLocationListLocate";
import DraftLocationListLocatePolicy from "./components/DraftLocationListLocatePolicy"
import DraftLocationListLocateAll from "./components/DraftLocationListLocateAll"
import Tabs from "./components/Tabs"


export default function Index() {

    const { activeTab, setActiveTab } = useDraftLocationListLocate()
    return <>
        <PageTitle size="small" title='لیست مکان های پیش فرض' />
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === 1 && <DraftLocationListLocatePolicy />}
        {activeTab === 2 && <DraftLocationListLocateAll />}
    </>
}
