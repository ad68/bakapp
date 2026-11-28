import { Link } from "react-router-dom";

export default function ProfileLink({ title, link, icon, isNew, comingSoon, type = "link" }: any) {
    return <>
        {type === "link" && <Link to={link} className="flex flex-col gap-2 items-center justify-center relative">

            <div className="bg-slate-100 relative shadow-md w-[60px] h-[60px] flex justify-center items-center rounded-xl">
                {isNew && <div className="bg-red-100 w-[40px] flex justify-center py-[2px] text-red-500 font-semibold rounded-lg text-[10px] top-[-2px] right-[-20px] absolute">
                    جدید
                </div>}
                {comingSoon && <div className="bg-blue-100 w-[40px] flex justify-center py-[2px] text-blue-500 font-semibold rounded-lg text-[10px] top-[-2px] right-[-20px] absolute">
                    به زودی
                </div>}
                {icon}
            </div>
            <span className="text-[10px] font-medium text-slate-800">{title}</span>
        </Link>}
        {type === "a" && <a href={link} className="flex flex-col gap-2 items-center justify-center relative">


            <div className="bg-slate-100 relative shadow-md w-[60px] h-[60px] flex justify-center items-center rounded-xl">
                {isNew && <div className="bg-red-100 w-[40px] flex justify-center py-[2px] text-red-500 font-semibold rounded-lg text-[10px] top-[-2px] right-[-10px] absolute">
                    جدید
                </div>}
                {comingSoon && <div className="bg-blue-100 w-[40px] flex justify-center py-[2px] text-blue-500 font-semibold rounded-lg text-[10px] top-[-2px] right-[-10px] absolute">
                    به زودی
                </div>}
                {icon}
            </div>
            <span className="text-xs font-medium text-slate-800">{title}</span>
        </a>}


    </>
}
