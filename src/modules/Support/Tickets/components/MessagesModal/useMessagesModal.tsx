import { useAxios, useAxiosWithToken } from "@/hooks"
import { useAuthStore } from "@/store/authStore"
import { useEffect, useState } from "react"

const useMessagesModal = ({ id }: any) => {
    const { token } = useAuthStore()
    const [data, setData] = useState<any>([])
    const [message, setMessage] = useState<string>("")
    const [file, setFile] = useState<any>()
    const [listLoading, setListLoading] = useState<boolean>(false)
    const [actionLoading, setActionLoading] = useState<boolean>(false)
    const fileHandleChange = (file: any) => {
        setFile(file)
    }
    const getTicketsDtl = () => {
        setListLoading(true)
        let params = {
            ticketId: id,
            pageNo: 0,
            pageSize: 100
        }
        useAxiosWithToken.post("/sabka/ticket-message/search-messages", params).then(
            (res) => {
                setData(res.data.elements)
            })
            .finally(() => {
                setListLoading(false)
            })
    }

    const sendMessage = () => {
        setActionLoading(true)

        let formData = new FormData()
        let messageInputDTO = {
            message: message,
            ticketId: id,
            token: token
        }
        formData.append("messageInputDTO", new Blob([JSON.stringify(messageInputDTO)], { type: "application/json" }));
        file && formData.append("file", file);
        useAxios.post("/sabka/ticket-message/add", formData).then(
            () => {
                getTicketsDtl()
                setMessage("")
                setFile(undefined)
            })
            .finally(() => {
                setActionLoading(false)
            })
    }
    useEffect(() => {
        getTicketsDtl()
    }, [])
    return {
        data,
        listLoading,
        message,
        setMessage,
        sendMessage,
        actionLoading,
        fileHandleChange,
        file
    }
}
export default useMessagesModal