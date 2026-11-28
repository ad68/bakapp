
import { CheckCheckIcon, DownloadCloud, Flag, MapPin, SplineIcon, Star, UploadCloudIcon } from "lucide-react";
import type { UserProgressCardProp } from "../../userProgress.types";
import { Line, Circle } from 'rc-progress';


export default function Index({ item }: UserProgressCardProp) {
    return <div className={`flex flex-col items-center px-5 py-2 justify-between relative rounded-[10px] bg-slate-50 pb-[90px]  mt-[10px]`}>
        <h2 className={`text-xs font-bold  text-white  text-center rounded-[5px] absolute  p-1 px-2 top-[-10px] right-[-2px] bg-slate-500`}>{item.missionOutputDTO.title}</h2>
        <div className="flex w-full justify-between mt-3 gap-2">
            <div className="text-sm flex  items-center gap-1">
                {<CheckCheckIcon className="text-green-500" />}
                <div className="font-bold text-[10px] text-slate-800">{`با ${item.missionOutputDTO.targetCount} ${item.missionOutputDTO.title} موفق ${item.missionOutputDTO.rewardValue} امتیاز دریافت خواهید کرد`}</div>
            </div>

        </div>
        <hr className="w-full mt-3" />
        <div className="h-[90px] w-full  py-1 px-5 absolute bottom-0 flex justify-between items-center  rounded-b-[10px]">
            <div className="w-[140px] mt-4 bg-slate-200  rounded-full flex pr-2 justify-between items-center">
                <div className="text-xs font-bold ">امتیاز شما</div>
                <div className="text-sm  shadow-md font-bold flex gap-1 items-center rounded-full  py-1 px-2 text-white bg-green-500 mr-2">
                    <div>{item.currentScore}</div>
                    <Star className="w-[15px] mt-[-3px]" />
                </div>
            </div>
            <div className="w-[80px] flex gap-2 flex-col items-center justify-center relative">
                <span className="text-xs text-purple-700 font-bold">درصد پیشرفت </span>
                <div className="w-[50px] h-[50px] relative">
                    <Circle percent={Math.trunc(item.progressPercentage)} trailWidth={5} strokeWidth={10} strokeColor="#00aafb" />
                    <div className="flex h-full w-full absolute top-0 justify-center items-center">{Math.trunc(item.progressPercentage)}%</div>
                </div>
            </div>


        </div>
        <div className={`absolute left-0 top-[-12px] flex justify-center items-center rounded-full w-[30px] h-[30px] bg-purple-700`}>
            {item.missionOutputDTO.operation === "LOCATE_SUBJECT_ITEM" && <MapPin className="text-white w-[20px]" />}
            {item.missionOutputDTO.operation === "LOCATE_RESULT" && <Flag className="text-white w-[20px]" />}
            {item.missionOutputDTO.operation === "SUBJECT_FILE" && <UploadCloudIcon className="text-white w-[20px]" />}
            {item.missionOutputDTO.operation === "SPLIT_SUBJECT_ITEM" && <SplineIcon className="text-white w-[20px]" />}
            {item.missionOutputDTO.operation === "FIX_EXTRA_INFO" && <DownloadCloud className="text-white w-[20px]" />}

        </div>
        <div>
            <Line percent={10} strokeWidth={4} strokeColor="#D3D3D3" />
            <Circle percent={10} strokeWidth={4} strokeColor="#D3D3D3" />
        </div>
    </div>
}
