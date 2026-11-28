import { Undo2Icon } from "lucide-react"
import PolicyDraftList from "./components/PolicyDraftList"
import AllDraftList from "./components/AllDraftList"

import Tabs from './components/Tabs'
import useDraftLocationListLocate from "./useDraftLocationListLocate"
export default function Index({ onClose, setDraftId, draftId }: any) {
    const { activeTab, setActiveTab } = useDraftLocationListLocate()
    return <>
        <div className="flex py-3 justify-between items-center px-3">
            <div className="py-4 px-4">لیست مکان های پیش فرض</div>
            <button onClick={onClose} className="bg-white border w-[90px] h-[34px] border-primary  text-primary flex justify-center items-center gap-2 rounded-full py-1 px-1 text-sm">
                <span>بازگشت</span>
                <Undo2Icon className="w-[20px]" />
            </button>
        </div>
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === 1 && <PolicyDraftList onClose={onClose} setDraftId={setDraftId} draftId={draftId} />}
        {activeTab === 2 && <AllDraftList onClose={onClose} setDraftId={setDraftId} draftId={draftId} />}
    </>
}
