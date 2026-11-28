import { useAxiosWithToken } from "@/hooks"
import { scrollToTop } from "@/utils/global"
import { useEffect, useState } from "react"
const useTickets = () => {
    const [data, setData] = useState<any>([])
    const [currentPage, setCurrentPage] = useState(0)
    const [totalElement, setTotalElement] = useState(0)
    const [addTicketModalIsOpen, setAddTicketModalIsOpen] = useState(false)
    const [selectedId, setSelectedId] = useState()
    const [messagesModalIsOpen, setMessagesModalIsOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const getTickets = () => {
        setLoading(true)
        let Params = {
            pageNo: currentPage,
            pageSize: 5
        }
        useAxiosWithToken.post("/sabka/ticket/search-tickets", Params).then((res) => {
            setData(res.data.elements)
            setTotalElement(res.data.totalElements)
        }).finally(() => { setLoading(false) })
    }
    useEffect(() => {
        getTickets()
        scrollToTop()
    }, [currentPage])

    return {
        data,
        currentPage,
        totalElement,
        loading,
        setCurrentPage,
        addTicketModalIsOpen,
        setAddTicketModalIsOpen,
        getTickets,
        messagesModalIsOpen,
        setMessagesModalIsOpen,
        setSelectedId,
        selectedId

    }
}
export default useTickets