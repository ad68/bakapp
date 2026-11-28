import useResult from "./result.biz"
import InfoModal from "./components/InfoModal"
import { InfoIcon } from "lucide-react"
import CustomSelect from "@/components/kit/CustomSelect"
import LocateResult from './components/LocateResult'
import MustBeAnnulled from './components/MustBeAnnulled'
import ReturnToAgency from './components/ReturnToAgency'
import Duplicated from './components/Duplicated'
import SubmitToAssessor from './components/SubmitToAssessor'
import WrongAddress from './components/WrongAddress'
export default function Index() {
    const { isInfoModalOpen, setIsInfoModalOpen, resultOptions, selectedResult, setSelectedResult } = useResult()
    return <section className="p-2 pb-40">
        <section className="border border-slate-200  rounded-lg p-2">
            <span className='block text-center'>نتیجه</span>
            <hr className='border-slate-300 my-1' />
            <button onClick={() => setIsInfoModalOpen(true)} className="border w-[90px] bg-white border-blue-500 text-blue-500 shadow-md h-[30px] flex justify-center mt-3 items-center gap-2 rounded-full">
                <InfoIcon className="stroke-blue-500 w-[20px]" />
                <span className="text-sm">نکات</span>
            </button>
            <section className="mt-1">
                <span className="font-light text-slate-700 text-xs">نتیجه:</span>
                <CustomSelect value={selectedResult} options={resultOptions} onChange={(e: any) => { setSelectedResult(e) }} />
            </section>
            {selectedResult === "1" && <LocateResult />}
            {selectedResult === "2" && <WrongAddress />}
            {selectedResult === "3" && <MustBeAnnulled />}
            {selectedResult === "4" && <ReturnToAgency />}
            {selectedResult === "5" && <SubmitToAssessor />}
            {selectedResult === "6" && <Duplicated />}

            <InfoModal isOpen={isInfoModalOpen} setIsOpen={setIsInfoModalOpen} />
        </section>
    </section>
}
