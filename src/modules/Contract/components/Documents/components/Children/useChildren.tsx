import { useAxios } from "@/hooks"
import { useAuthStore } from "@/store/authStore"
import { useNegotiationStore } from "@/store/negotiationStore"
import { useEffect, useState } from "react"


const useChildren = () => {
    const { token } = useAuthStore()
    const { employee } = useNegotiationStore()
    const [imageList, setImageList] = useState<any>([])
    const [listLoading, setListLoading] = useState(false)
    const getImageList = () => {
        setListLoading(true)
        let formData = new FormData();
        formData.append("token", token ?? "")
        useAxios.post("/sabka/document/get-document-by-token", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }).then(res => {
            let list = res.data;
            setImageList(list)

        }).finally(() => setListLoading(false))
    }
    useEffect(() => {
        getImageList()
    }, [])

    return {
        employee,
        imageList,
        listLoading
    }
}
export default useChildren