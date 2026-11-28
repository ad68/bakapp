import { useEffect, useState } from "react";
import type { SlidingModalProp } from "./slidingModal.type";
import { XIcon } from "lucide-react";


export default function SlidingModal({ isOpen, children, keepChildren, onClose, title }: SlidingModalProp) {
    const [showChildren, setShowChildren] = useState(false)
    useEffect(() => {
        if (isOpen) {
            setShowChildren(true)
        }
        else {
            setTimeout(() => {
                setShowChildren(false)
            }, 400);
        }
    }, [isOpen])
    return <section className={`w-full h-full  overflow-scroll  fixed bg-white ${isOpen ? `top-0` : `top-[-100%]`} transition-all duration-500 left-0 z-[1003]`}>
        {
            title && <div className="border-b shadow-md shadow-slate-200 py-3 flex justify-between px-4 rounded-b-xl">
                <span>{title}</span>
                <button onClick={onClose} className="w-[25px] h-[25px] bg-white shadow-md rounded-full border border-slate-100 flex justify-center items-center">
                    <XIcon size={15} className="text-slate-600" />
                </button>
            </div>
        }
        {
            keepChildren ? children : showChildren && <>
                {children}
            </>
        }


    </section>;
}
