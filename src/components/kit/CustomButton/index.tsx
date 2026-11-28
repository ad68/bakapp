import React, { forwardRef, type ReactNode } from "react";
import './style.css'
import { cn } from "@/lib/utils";
type Variant = "default" | "outlined";
type Color = "default" | "danger" | "secondary" | "dark" | "warning";
type CustomButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    onClick?: () => void;
    children: React.ReactNode;
    className?: string;
    variant?: "default" | "outlined";
    color?: "default" | "danger" | "secondary" | "dark" | "warning";
    size?: "small" | "normal";
    loading?: boolean
    round?: boolean,
    icon?: ReactNode,
    disabled?: boolean,
    type?: "submit" | "reset" | "button" | undefined
};

const CustomButton = forwardRef<HTMLButtonElement, CustomButtonProps>(
    ({ onClick, children, className, type = "submit", icon, loading, disabled, color, round, size = "normal", variant = "default" }, ref) => {
        const baseStyles =
            `relative shadow-md overflow-hidden w-auto ${size === "small" ? ` h-[32px]` : `h-[42px]`} min-w-[100px] flex ${round ? "rounded-full" : "rounded-[6px]"} justify-center items-center p-[5px]  transition-all duration-300"`

        const buttonVariants: Record<Variant, Record<Color, string>> = {
            default: {
                default:
                    "bg-primary  shadow-primary hover:bg-primary-600  active:bg-primary-800 text-white border-primary",
                danger:
                    "bg-red-500  shadow-red-500 hover:bg-red-600 active:bg-red-700 text-white border-red-400",
                secondary:
                    "bg-blue-500  shadow-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white border-blue-400",
                warning:
                    "bg-orange-500  shadow-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white border-orange-400",
                dark:
                    "bg-slate-500  shadow-slate-500 hover:bg-dark-600 active:bg-dark-700 text-white border-dark-400",
            },
            outlined: {
                default:
                    "bg-white border shadow-primary text-primary border-primary hover:bg-slate-200",
                danger:
                    "bg-white border text-red-500 border-red-500 hover:bg-red-50",
                warning:
                    "bg-white border text-orange-500 border-orange-500 hover:bg-orange-50",
                secondary:
                    "bg-white border text-blue-500 border-blue-500 hover:bg-blue-50",
                dark:
                    "bg-white border text-slate-500 border-slate-500 hover:bg-slate-50",
            },
        };
        const getButtonVariantClasses = (variant: Variant = "default", color: Color = "default") => {
            return buttonVariants[variant][color];
        };
        return (
            <button
                ref={ref}
                onClick={onClick}
                disabled={loading || disabled}
                type={type}
                className={cn("group font-semibold active:scale-[0.98] disabled:opacity-70", baseStyles, getButtonVariantClasses(variant, color), className)}
                dir="rtl"
                style={{ textAlign: "right" }}
            >
                {loading ? <section className={size === "small" ? "btnLoaderTiny" : "btnLoader"}></section> : <div className="flex justify-center items-center gap-[3px] text-sm  z-10">
                    {icon && icon}
                    {children}</div>}
            </button>
        );
    }
);

CustomButton.displayName = "CustomButton";

export default CustomButton;
