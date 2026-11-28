import CustomButton from "@/components/kit/CustomButton";
import SignatureCanvas from "react-signature-canvas";
import useAddSignatureModal from "./useAddSignatureModal";
import { Undo2Icon } from "lucide-react";

export default function Index({ saveSign, signature, onClose }: any) {
    const { clear, save, sigPad } = useAddSignatureModal({ saveSign, signature })
    return (<section className="p-4">
        <section className="mt-5">
            <span className="text-primary font-bold text-lg">امضای دیجیتال</span>
        </section>
        <section className="w-[350px] h-[400px] mt-2 m-auto border rounded-md">
            <SignatureCanvas
                ref={sigPad}
                penColor="black"
                canvasProps={{ width: 350, height: 400, className: "sigCanvas", border: "1px solid silver !important" }}
            />
        </section>
        <section className="flex gap-5 mt-5 justify-end">
            <CustomButton variant="outlined" className="" onClick={onClose}>
                <Undo2Icon />
                بستن</CustomButton>
            <CustomButton color="danger" onClick={clear}>

                پاک کردن
            </CustomButton>
            <CustomButton onClick={save}>ذخیره</CustomButton>

        </section>
    </section>)
}
