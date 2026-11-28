import PageTitle from "@/components/kit/PageTitle"
import useSalarySlip from "./useSalarySlip"
import { downloadPdf } from "@/utils/global"
import CustomButton from "@/components/kit/CustomButton"
import { Download, Eye } from "lucide-react"
import NoRecord from "@/components/kit/NoRecord"
import ListLoader from "@/components/kit/ListLoader"
export default function Index() {
    const { idCard, loading } = useSalarySlip()
    return <div>
        <PageTitle title="کارت شناسایی" />
        <div className="flex justify-center">
            {loading && <ListLoader />}
        </div>

        {!loading && idCard &&
            <div className="flex justify-center mt-5 gap-2">
                <CustomButton onClick={() => (downloadPdf(idCard))}>
                    <Download />
                    دانلود کارت شناسایی
                </CustomButton>

                <a href={idCard} target="_blank"><CustomButton color="secondary">
                    <Eye />
                    نمایش
                </CustomButton></a>

                {!idCard && !loading && <NoRecord />}
            </div>

        }


    </div>
}
