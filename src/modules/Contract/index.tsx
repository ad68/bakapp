
import BasicInfo from './components/BasicInfo'
import Signature from './components/Signature'
import Documents from './components/Documents'
import JobInfo from './components/jobInfo'
import ChildInfo from './components/ChildInfo'
import Warranty from './components/Warranty'
import Welcome from './components/Welcome'
import useContract from './useContract'
import Overview from './components/Overview'
import ListLoader from '@/components/kit/ListLoader'
import { cn } from '@/lib/utils'
export default function Index() {
    const { currentStep, goToNextStep, setBasicInfo, basicInfo, contractStep, setContractStep, loading, setCurrentStep, goToOverview, documentStep, goToNextDocumentStep, setDocumentStep, goToJobStep, goToChildStep, goToExtraStep, goToPartnerStep, goToChildrenStep, getContractInfo } = useContract()
    return <>
        {loading && <div className='fixed top-0 left-0 w-full h-full bg-white z-[10000] justify-center items-center flex flex-col gap-2 font-bold'>
            <p>شما در حال هدایت به بازوی مدیریت قراردادها هستید</p>
            <ListLoader />
        </div>}
        <section className="max-w-xl m-auto">
            {contractStep === 1 && <Welcome setContractStep={setContractStep} getContractInfo={getContractInfo} />}
            {contractStep === 2 && <Overview documentStep={documentStep} setDocumentStep={setDocumentStep} goToExtraStep={goToExtraStep} goToPartnerStep={goToPartnerStep} goToNextDocumentStep={goToNextDocumentStep} setCurrentStep={setCurrentStep} setContractStep={setContractStep} goToChildrenStep={goToChildrenStep} />}
            {contractStep === 3 && <>
                <div className="m-auto w-[440px] max-w-full">
                    {<div className={cn(currentStep === 1 ? "block" : "hidden")}>
                        <BasicInfo goToOverview={goToOverview} goToChildStep={goToChildStep} goToNextStep={goToNextStep} setBasicInfo={setBasicInfo} />
                    </div>}
                    {<div className={cn(currentStep === 2 ? "block" : "hidden")}>
                        <JobInfo setCurrentStep={setCurrentStep} basicInfo={basicInfo} goToOverview={goToOverview} />
                    </div>}
                    {currentStep === 3 && <Documents documentStep={documentStep} goToNextStep={goToNextStep} goToOverview={goToOverview} />}
                    {currentStep === 4 && <Signature goToOverview={goToOverview} />}
                    {<div className={cn(currentStep === 5 ? "block" : "hidden")}>
                        <ChildInfo setCurrentStep={setCurrentStep} basicInfo={basicInfo} goToJobStep={goToJobStep} setBasicInfo={setBasicInfo} goToOverview={goToOverview} />
                    </div>}
                    {<div className={cn(currentStep === 6 ? "block" : "hidden")}>
                        <Warranty goToOverview={goToOverview} />
                    </div>}
                </div>
            </>}
            {contractStep === 1 && <>
                <p className="text-center absolute bottom-[30px] w-full left-0 font-semibold text-[14px]">نسخه 1.0.0</p>
                <section className="w-full absolute flex gap-1 justify-center items-center bottom-[10px] left-0 text-center font-light text-[12px]">
                    <div> طراحی و توسعه سامانه</div>
                    <a href="https://iranianpooshesh.com/fa" className="text-primary font-bold">ایرانیان پوشش</a>
                    <img src="/irp-32x32.png" className="w-[22px]" alt="" />
                </section>
            </>}

        </section>

    </>
}
