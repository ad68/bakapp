import { ArrowLeft, Check } from "lucide-react"
function Box({ number, active, passed }: { number: number, active: boolean, passed: boolean }) {
    return <div className={`w-[30px] h-[30px] ${passed ? `bg-primary text-white` : "bg-slate-100"} ${active ? "border-[2px] border-green-500" : ""} rounded-full text-sm pt-[1px] font-bold flex justify-center items-center`}>
        {passed ? <Check className="text-white w-[20px]" /> : number}
    </div>
}
export default function Index({ currentStep }: { currentStep: number }) {
    return <div className="flex justify-center items-center bg-slate-50 gap-2 px-2 py-2">
        <Box number={1} active={currentStep === 1} passed={currentStep > 1} />
        <ArrowLeft className="w-[15px]" />
        <Box number={2} active={currentStep === 2} passed={currentStep > 2} />
        <ArrowLeft className="w-[15px]" />
        <Box number={3} active={currentStep === 3} passed={currentStep > 3} />
        <ArrowLeft className="w-[15px]" />
        <Box number={4} active={currentStep === 4} passed={currentStep > 4} />


        {/* <ArrowLeft className="w-[15px]" /> */}
        {/*  <div className="border h-[1px] w-[10px]"></div> */}
        {/*  <Box number={6} active={currentStep === 6} passed={currentStep > 6} /> */}

    </div>
}
