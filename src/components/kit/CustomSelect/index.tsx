/* import { forwardRef } from "react";
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from "@/components/ui/select";
type CustomSelectProps = {
    options: { value: string; label: string }[];
    defaultValue?: string;
    onChange: (value: string) => void;
    value?: string,
    className?: string;
};

const CustomSelect = forwardRef<HTMLButtonElement, CustomSelectProps>(
    ({ options, defaultValue, onChange, value, className }, ref) => {
        return (
            <Select defaultValue={defaultValue} value={value} onValueChange={onChange}>
                <SelectTrigger dir="rtl" ref={ref} className={`w-full h-12 bg-white text-black text-xs  rounded-[10px] border border-[#EBEBEB] ${className}`}>
                    <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent className="cursor-pointer text-right z-[1001]">
                    {options.map((option) => (
                        <SelectItem dir="rtl" className="cursor-pointer text-right bg-white" key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        );
    }
);

CustomSelect.displayName = "CustomSelect";

export default CustomSelect; */

import React from "react";
import Select from "react-select";
import './style.css'
type OptionType = {
    value: string;
    label: string;
};

type CustomSelectProps = {
    options: OptionType[];
    defaultValue?: string;
    onChange: (value: string | null) => void;
    value?: string | number | null;
    className?: string;
    placeHolder?: string;
    disabled?: boolean
    instanceId?: string;
    components?: any;
    loading?: boolean;
};

const CustomSelect: React.FC<CustomSelectProps> = ({
    options,
    defaultValue,
    onChange,
    value,
    className,
    disabled,
    placeHolder,
    instanceId,
    components,
    loading
}) => {

    const selectedOption = options.find((o) => o.value === value) || null;
    const defaultOption = options.find((o) => o.value === defaultValue);

    return (
        <Select
            className={className}
            classNamePrefix="custom-select"
            isClearable
            isDisabled={disabled}
            options={options}
            components={components}
            instanceId={instanceId}
            isLoading={loading}
            defaultValue={defaultOption}
            value={selectedOption}
            noOptionsMessage={() => "موردی وجود ندارد"}
            onChange={(option) => onChange(option ? option.value : null)}
            placeholder={placeHolder || "لطفا یک مورد را انتخاب کنید"}
            styles={{
                control: (provided) => ({
                    ...provided,
                    height: "36px",
                    borderRadius: "6px",
                    fontSize: "14px",
                    borderColor: "#EBEBEB",
                    backgroundColor: "#fff",
                    opacity: disabled ? "0.5" : "1"
                }),
                option: (provided, state) => ({
                    ...provided,
                    cursor: "pointer",
                    backgroundColor: state.isSelected
                        ? "#f0f0f0"
                        : state.isFocused
                            ? "#f9f9f9"
                            : "#fff",
                    color: "#000",
                }),
                singleValue: (provided) => ({
                    ...provided,
                    color: "#000",
                }),
                placeholder: (provided) => ({
                    ...provided,
                    color: "#999",
                }),
            }}
        />

    );
};

export default CustomSelect;
