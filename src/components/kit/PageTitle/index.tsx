import { Undo2Icon } from "lucide-react";
import { useNavigate } from "react-router-dom";

type PageTitleProp = {
    title: string;
    miniDescription?: string,
    size?: "small" | "big",
    backUrl?: string | undefined,
    action?: () => void
}
export default function PageTitle({ title, size = "big", miniDescription, backUrl, action }: PageTitleProp) {
    const navigate = useNavigate()
    const goBack = () => {
        if (backUrl) {
            navigate(backUrl)
        }
        else if (action) {
            action()
        }
        else {
            navigate(-1)
        }
    }
    return <header className="flex items-center justify-between w-full py-3 mt-3 px-4">
        <div className={`relative w-full ${size === "small" ? "text-sm" : `text-2xl font-bold`}`}>
            {!!miniDescription && <span className="absolute top-[-23px] right-0  py-[0.5px]  text-blue-600 font-light">
                {miniDescription}</span>}
            {title}</div>
        <button onClick={goBack} className="bg-blue-50 w-[120px] shadow-md text-blue-500 flex justify-center items-center gap-2 rounded-full py-1 px-3 text-sm">
            <span className="font-bold">بازگشت</span>
            <Undo2Icon className="w-[15px]" />
        </button>

    </header>
}
