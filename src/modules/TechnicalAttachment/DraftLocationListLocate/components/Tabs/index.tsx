export default function Index({ activeTab, setActiveTab }: { activeTab: number, setActiveTab: (value: number) => void }) {
    return <section className="flex justify-center gap-1 mt-1 px-2">
        <span onClick={() => setActiveTab(1)} className={`text-center px-2 text-xs  cursor-pointer shadow-md rounded-full py-3 ${activeTab === 1 ? `bg-primary text-white` : `bg-slate-100  text-primary`}`}>مکان های پیش فرض این پرونده</span>
        <span onClick={() => setActiveTab(2)} className={`text-center px-2 text-xs cursor-pointer shadow-md  rounded-full py-3 ${activeTab === 2 ? `bg-primary text-white` : `bg-slate-100  text-primary`}`}>کل مکان های پیش فرض</span>
    </section>
}
