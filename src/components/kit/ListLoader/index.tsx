import { cn } from '@/lib/utils'
import './style.css'
export default function ListLoader({ color }: { color?: "dark" | "light" }) {
    return <section className={cn(color === "light" ? "listLoaderLight" : "listLoader")}></section>
}
