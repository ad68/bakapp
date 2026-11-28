import type { ReactNode } from "react"

export type SlidingModalProp = {
    isOpen: boolean,
    children: ReactNode,
    onClose?: () => void,
    title?: string,
    setIsOpen?: (value: boolean) => void,
    keepChildren?: boolean
}