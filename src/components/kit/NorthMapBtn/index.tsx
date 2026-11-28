import { Triangle } from "lucide-react";

export default function NorthMapBtn({ bearing, resetRotation }: { resetRotation: any, bearing: any }) {
    return <button onClick={resetRotation} style={{ transform: `rotate(${bearing}deg)` }} className="fixed z-[1000] flex-col bg-white w-[45px] h-[45px] shadow-lg top-[85px] rounded-full flex justify-center items-center left-2" >
        <Triangle fill="red" stroke="red" size={10} />
        {/* <Triangle fill="black" className="rotate-180 mt-[-2px]" stroke="black" size={10} /> */}
        <span className="text-[10px]">شمال</span>
        {/* {Math.trunc(bearing)} */}
    </button>
}
