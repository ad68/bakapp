import { Link } from 'react-router-dom'
import Login from './components/Login'
import { Undo2Icon } from 'lucide-react'
export default function Index({ setContractStep, getContractInfo }: any) {
    return <>
        <section className={`h-[300px] flex flex-col  items-center gap-2 rounded-b-[300px] bg-gradient-to-b from-primary to-[#247f4d] overflow-hidden relative z-0`}>
            <img className="w-[200px] mt-[30px]" src="/ir-white.svg" />
            <div className="text-white  font-bold text-[18px]">سامانه مدیریت قراردادها</div>
        </section>
        <Link to="/home" className='flex gap-1 items-center text-sm justify-center mt-2 bg-slate-100 w-[150px] m-auto rounded-full py-[2px] text-slate-600 '>بازگشت به اپلیکیشن
            <Undo2Icon size={16} />
        </Link>
        <Login setContractStep={setContractStep} getContractInfo={getContractInfo} />

    </>
}
