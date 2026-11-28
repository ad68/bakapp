import useLogin from "./hooks/useLogin"
import RequestActiveCode from './components/RequestActiveCode'
import VerifyActiveCode from './components/VerifyActiveCode'
export default function Index({ setContractStep, getContractInfo }: any) {
    const { loginMode, requestActiveCode, mobileNumber, setMobileNumber, goToRequestACtiveCode, actionLoading } = useLogin()
    return <section className=" w-full flex flex-col  relative ">

        <div className="mt-[10px]">
            {loginMode === "requestActiveCode" && <RequestActiveCode actionLoading={actionLoading} requestActiveCode={requestActiveCode} mobileNumber={mobileNumber} setMobileNumber={setMobileNumber} />}
            {loginMode === "login" && <VerifyActiveCode getContractInfo={getContractInfo} setContractStep={setContractStep} goToRequestACtiveCode={goToRequestACtiveCode} mobileNumber={mobileNumber} requestActiveCode={requestActiveCode} />}
        </div>

    </section>
}
