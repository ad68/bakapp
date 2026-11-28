// components/ui/CustomTextBox.tsx
import { forwardRef } from "react";
import { Input } from "@/components/ui/input";
import { persianToEnglishNumber } from "@/utils/global";
type CustomTextBoxProps = {
    value?: any;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    disabled?: boolean,
    maxLength?: number
    size?: "small" | "normal",
    inputMode?: "search" | "text" | "email" | "tel" | "url" | "none" | "numeric" | "decimal" | undefined
};
const CustomTextBox = forwardRef<HTMLInputElement, CustomTextBoxProps>(
    ({ value, onChange, placeholder, className, maxLength, disabled, inputMode, size = "normal" }, ref) => {
        return (
            <Input
                ref={ref}
                inputMode={inputMode}
                value={value}
                disabled={disabled}
                maxLength={maxLength}
                onChange={(e) => onChange(persianToEnglishNumber(e.target.value))}
                placeholder={placeholder || "متن خود را وارد کنید"}
                dir="rtl"
                className={`w-full ${size === "small" ? "h-[32px]" : "h-[42px]"} bg-white  text-black text-xs font-medium rounded-[6px] border border-[#EBEBEB] ${className}`}
            />
        );
    }
);

CustomTextBox.displayName = "CustomTextBox";

export default CustomTextBox;
