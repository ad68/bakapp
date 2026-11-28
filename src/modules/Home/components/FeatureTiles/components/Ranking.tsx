import { CupIcon } from "@/assets/icons/CupIcon";
import { useEffect, useState } from "react";
import Fireworks from "react-canvas-confetti/dist/presets/fireworks";

export default function Index() {
    const [autoRun, setAutoRun] = useState(false)
    const [btnDisable, setBtnDisable] = useState(false)
    useEffect(() => {
        if (true) {
            setTimeout(() => {
                setAutoRun(false)
            }, 5000);
        }
    }, [autoRun])

    useEffect(() => {
        if (btnDisable) {
            setTimeout(() => {
                setBtnDisable(false)
            }, 6000);
        }
    }, [btnDisable])
    return <>
        {autoRun && <section className="relative z-50">
            <Fireworks decorateOptions={(options) => ({
                ...options,
                particleCount: 60,
                spread: 70,
                startVelocity: 55,
                gravity: 1.3,
                ticks: 180,
                scalar: 0.9,
                colors: ["#ff4d4f", "#ffd666", "#40a9ff"],
                origin: { x: 0.5, y: 0.6 },
            })}
                autorun={{ speed: 0.1 }}
            />
        </section>}




        <button disabled={btnDisable} onClick={() => { setAutoRun(true), setBtnDisable(true) }} className="flex justify-center m-auto px-5 items-center shadow-xl gap-2 mb-4 relative bg-purple-500 rounded-full p-2 bg-gradient-to-br from-purple-700 to-red-500">
            <span className="absolute  text-[11px] text-white bg-red-500 p-1 px-2 rounded-full top-[-5px] right-[-10px] font-bold">جدید</span>
            <CupIcon className='w-[60px] flex-0' />
            <div className='text-white text-[14px] font-bold flex flex-col text-center col-span-3'>
                <span>با فعالیت بیشتر، رتبه ‌ات مهم میشه</span>
                <span>جدول رتبه بندی</span>
            </div>
        </button>
    </>
}
