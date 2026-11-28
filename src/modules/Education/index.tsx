import { PlayCircle } from "lucide-react";
export default function Index() {
    const base = "https://cc.bakapp.ir/constant-content/bakapp-edu"
    const arr = [
        { id: 1, title: "نحوه لاگین و رفع خطای ورود احتمالی", url: base + "/1.mp4" },
        { id: 2, title: "نحوه نصب و بروزرسانی اپ", url: base + "/2.mp4" },
        { id: 3, title: "توضیحات مربوط به داشبورد", url: base + "/3.mp4" },
        { id: 4, title: "آموزش پیوست فنی در حالت آنلاین", url: base + "/4.mp4" },
        { id: 5, title: "توضیحات مربوط به ایجاد مکان پیش فرض (کاربردی جهت تسریع فرآیند تقسیم قلم)", url: base + "/5.mp4" },
        { id: 6, title: "آموزش ارسال پیامک", url: base + "/6.mp4" },
        { id: 7, title: "آموزش آفلاین کردن پیوست فنی", url: base + "/7.mp4" },
        /*{ id: 8, title: "آموزش  پیوست فنی در حالت آفلاین", url: base + "/8.mp4" }, */
    ]
    return <main className='m-auto w-[440px] max-w-full px-2'>
        <h1 className="font-bold block m-auto text-2xl mt-5 top-5 text-center">آموزش ها</h1>
        {arr.map((item, index) => (
            <div key={index} className="flex items-center px-4 gap-2 mt-5  bg-slate-50 p-2 rounded-full text-slate-700">
                <PlayCircle className="w-[40px] text-primary flex-none" />
                <a href={item.url} target="_blank"><span className="font-bold">{index + 1}</span> - {item.title}</a>
            </div>
        ))}
    </main>
}
