import CustomButton from "@/components/kit/CustomButton";
/* import SignatureCanvas from "react-signature-canvas";
import useSignature from "./useSignature"; */
import AddSignatureModal from './components/AddSignatureModal'


import SlidingModal from "@/components/kit/SlidingModal";
import useSignature from "./useSignature";
import ListLoader from "@/components/kit/ListLoader";
import { Download, Info } from "lucide-react";
import PageTitle from "@/components/kit/PageTitle";
const SignaturePad = ({ goToOverview }: any) => {
    const { isAddSignatureModalOpen, setIsAddSignatureModalOpen, saveSign, finalSave, signature, contract, settlement, actionLoading, listLoading } = useSignature({ goToOverview })
    return (
        <>
            <PageTitle title="امضای قرارداد" action={goToOverview} />
            {listLoading && <div className="flex justify-center mt-[20px]"><ListLoader /></div>}
            {!listLoading && <>
                <section className="w-full flex flex-col gap-2 px-4 m-auto mt-2">

                    <div className="flex  rounded-lg bg-[#ff5f5f0f] gap-2 text-justify items-start p-4">
                        <Info size={20} className="flex-none text-red-500" />
                        <p className="text-red-600 font-semibold text-sm">کاربر محترم لطفا پس از دانلود و مطالعه قرار داد، جهت امضای دیجیتال قرارداد اقدام فرمایید.</p>
                    </div>
                    {contract &&
                        <a
                            href={`data:application/pdf;base64,${contract}`}
                            download="contract.pdf"
                            className=" bg-green-100  mt-2 relative rounded-full px-4 py-3 flex text-sm  w-[260px] m-auto justify-center text-slate-700 font-bold gap-2"
                        >
                            <div className="absolute w-[44px] text-white flex justify-center  top-0 right-0 h-full  items-center bg-green-400 rounded-full"><Download size={20} /></div>
                            دانلود قرارداد (PDF)
                        </a>
                    }

                    {settlement &&
                        <a
                            href={`data:application/pdf;base64,${settlement}`}
                            download="settlement.pdf"
                            className=" bg-[#006dff1a] relative rounded-full w-[260px] m-auto px-4 py-3 flex text-sm  justify-center text-slate-700 font-bold gap-2"
                        >

                            <div className="absolute w-[44px] text-white flex justify-center  top-0 right-0 h-full  items-center bg-blue-500 rounded-full"><Download size={20} /></div>

                            دانلود تسویه حساب (PDF)

                        </a>
                    }
                    <hr className="mt-3" />
                    <section className="flex gap-2 mt-1 justify-end">
                        <CustomButton round color={signature ? "warning" : "dark"} className="px-4" onClick={() => { setIsAddSignatureModalOpen(true) }}>
                            {signature ? "ویرایش" : "ایجاد"} امضای دیجیتال
                        </CustomButton>
                        <CustomButton round loading={actionLoading} onClick={finalSave}>ذخیره</CustomButton>
                    </section>
                </section>
            </>}

            <SlidingModal keepChildren={true} isOpen={isAddSignatureModalOpen}>
                <AddSignatureModal signature={signature} saveSign={saveSign} onClose={() => (setIsAddSignatureModalOpen(false))} />
            </SlidingModal>
        </>
    );
};

export default SignaturePad;