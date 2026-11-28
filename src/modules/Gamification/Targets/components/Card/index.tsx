import { LocateSubjectIcon } from "@/assets/icons/LocateSubjectIcon";
import { CheckCheckIcon, StarIcon } from "lucide-react";
import type { GamificationTargetsCardProp } from "../../gamificationTargets.types";
import { FinishIcon } from "@/assets/icons/FinishIcon";
import { UploadDocumentIcon } from "@/assets/icons/UploadDocumentIcon";
import { SplitIcon } from "@/assets/icons/SplitIcon";
import { CompletionInfoIcon } from "@/assets/icons/CompletionInfoIcon";
const getColor = (operation: any) => {
    if (operation === "LOCATE_SUBJECT_ITEM") {
        return {
            border: "border-green-400",
            titleBgColor: "bg-green-200",
            iconBgColor: "bg-green-50"
        }
    }
    else if (operation === "LOCATE_RESULT") {
        return {
            border: "border-purple-400",
            titleBgColor: "bg-purple-200",
            iconBgColor: "bg-purple-50"
        }
    }
    else if (operation === "SUBJECT_FILE") {
        return {
            border: "border-yellow-400",
            titleBgColor: "bg-yellow-200",
            iconBgColor: "bg-yellow-50"
        }
    }
    else if (operation === "SPLIT_SUBJECT_ITEM") {
        return {
            border: "border-orange-400",
            titleBgColor: "bg-orange-200",
            iconBgColor: "bg-orange-50"
        }
    }
    else if (operation === "FIX_EXTRA_INFO") {
        return {
            border: "border-rose-400",
            titleBgColor: "bg-rose-200",
            iconBgColor: "bg-rose-50"
        }
    }

}
export default function Index({ item }: GamificationTargetsCardProp) {
    return <div className={`flex items-center px-5 py-2 justify-between relative rounded-[30px] border border-b-[4px] ${getColor(item.operation)?.border}  mt-[10px]  shadow-md`}>
        <h2 className={`text-sm font-bold  text-gray-700 ${getColor(item.operation)?.titleBgColor} text-center rounded-full absolute p-1 px-2 top-[-10px]`}>{item.title}</h2>
        <div className="flex flex-col mt-4 gap-2">
            <div className="text-sm flex items-center gap-1">
                <CheckCheckIcon className="text-green-500" />
                <div className="font-bold text-slate-600">{item.targetCount} {item.title} موفق</div>
            </div>
            <div className="text-[12px] w-[150px] rounded-full justify-center p-[2px] flex items-center gap-1 bg-rose-500 text-white">
                <StarIcon className="w-[20px]" />
                <div className="text-sm pr-1">{item.rewardValue} امتیاز</div>
            </div>
        </div>
        <div className={`${getColor(item.operation)?.iconBgColor} flex justify-center items-center rounded-full w-[80px] h-[80px]`}>
            {item.operation === "LOCATE_SUBJECT_ITEM" && <LocateSubjectIcon className="w-[50px] mt-[-10px]" />}
            {item.operation === "LOCATE_RESULT" && <FinishIcon className="w-[50px]" />}
            {item.operation === "SUBJECT_FILE" && <UploadDocumentIcon className="w-[50px]" />}
            {item.operation === "SPLIT_SUBJECT_ITEM" && <SplitIcon className="w-[50px]" />}
            {item.operation === "FIX_EXTRA_INFO" && <CompletionInfoIcon className="w-[50px]" />}

        </div>
    </div>
}
