import { toastError, toastSuccess } from "@/components/kit/toast"
import { useAxiosWithToken } from "@/hooks"
import { bulkSaveToIDB, clearStore, getPaginatedDataFromIDB } from "@/lib/indexdb"
import { useEffect, useState } from "react"
import type { SendGroupSmsFilter } from "./sendGroupSms.types";
import { MOBILE } from "@/constants/regex";
import { hasValue } from "@/utils/global";

const initialState: SendGroupSmsFilter = {
    provinceId: "",
    countyId: "",
    districtId: "",
    ruralDistrictId: "",
    placeId: "",
};
const useSendGroupSms = () => {

    const [filter, setFilter] = useState<SendGroupSmsFilter>(initialState)
    const [data, setData] = useState<any>([])
    const [loading, setLoading] = useState(false)
    const [saveMobileLoading, setSaveMobileLoading] = useState(false)
    const [selectedCase, setSelectedCase] = useState<Array<any>>([])
    const [hasFetched, setHasFetched] = useState(false)
    const [workMobileNumber, setWorkMobileNumber] = useState<any>()
    const [userInfo, setUserInfo] = useState<any>()
    const [mobileNumberDisabled, setMobileNumberDisabled] = useState<any>(false)
    const [currentPage, setCurrentPage] = useState<number>(1)
    const [totalPage, setTotalPage] = useState<number>(1)
    const [smsModalIsOpen, setSmsModalIsOpen] = useState(false)
    const [allSmsModalIsOpen, setAllSmsModalIsOpen] = useState(false)

    const [selectedItem, setSelectedItem] = useState()
    const saveToDataBase = async (data: any) => {
        await bulkSaveToIDB(data);
    };

    const updateFilter = (key: keyof SendGroupSmsFilter, value: string) => {
        setFilter({ ...filter, [key]: value })
    }
    const clearFilter = () => {
        setFilter(initialState)
    }
    const getUserInfo = () => {
        setLoading(true)
        useAxiosWithToken.post("/sabka/personal-info/search-by-token").then(res => {
            setUserInfo(res.data)
        }).finally(() => setLoading(false))
    }
    const saveMobileNumber = () => {
        if (MOBILE.test(workMobileNumber)) {
            setSaveMobileLoading(true)
            let params = {
                workMobileNumber: workMobileNumber
            }
            useAxiosWithToken.post("/sabka/personal-info/set-work-mobile-number", params).then(() => {
                getUserInfo(),
                    toastSuccess("با موفقیت ذخیره شد")
            }).finally(() => {
                setSaveMobileLoading(false)
            })
        }
        else {
            toastError('شماره موبایل را به درستی وارد کنید')
        }
    }
    useEffect(() => {
        getUserInfo()
    }, [])
    useEffect(() => {

        if (hasValue(userInfo?.workMobileNumber)) {
            setWorkMobileNumber(userInfo?.workMobileNumber)
            setMobileNumberDisabled(true)
        }
        else {
            setMobileNumberDisabled(false)
        }
    }, [userInfo])
    useEffect(() => {
        console.log("filter", filter)
    }, [filter])
    useEffect(() => {
        console.log("selectedCase", selectedCase)
    }, [selectedCase])

    const showSmsModal = () => {
        /*  setSelectedItem(value) */
        setSmsModalIsOpen(true)
    }
    const checkBoxHandleChange = (checked: any, value: any) => {
        console.log('value', value)
        console.log('checked', checked)
        if (checked) {
            setSelectedCase(prev => ([...prev, value]))
        }
        else {
            setSelectedCase(prev => prev.filter(el => el !== value))
        }

    }
    const closeSmsModal = () => {
        setSelectedItem(undefined)
        setSmsModalIsOpen(false)
    }
    const closeAllSmsModal = () => {

        setAllSmsModalIsOpen(false)
    }
    const showAllSmsModal = () => {

        setAllSmsModalIsOpen(true)
    }
    const getList = async () => {
        setLoading(true);

        const data = filter
        try {
            const res = await useAxiosWithToken.post("/sabka/technical/annex/search/locate-reviews", data);
            const aaa = [...res.data]
            await clearStore()
            await saveToDataBase(aaa);
            setHasFetched(true)
            setTimeout(() => {
                setLoading(false)
            }, 100);

            loadList(1)
        } catch (error: any) {
            setLoading(false)
            toastError(error.response.data.message)
        }
    };
    async function loadList(pageNumber: number) {
        const { data, totalPages } =
            await getPaginatedDataFromIDB<Comment>(
                'myDatabase',
                'locateReviews',
                pageNumber,
                10
            );
        setData(data)
        setTotalPage(totalPages)
    }
    useEffect(() => {
        getList()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if (hasFetched) {
            loadList(currentPage)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentPage])
    return {
        data,
        loading,
        currentPage,
        getList,
        setCurrentPage,
        updateFilter,
        filter,
        totalPage,
        showSmsModal,
        closeSmsModal,
        smsModalIsOpen,
        selectedItem,
        clearFilter,
        allSmsModalIsOpen,
        showAllSmsModal,
        closeAllSmsModal,
        checkBoxHandleChange,
        selectedCase,
        workMobileNumber,
        setWorkMobileNumber,
        saveMobileNumber,
        saveMobileLoading,
        mobileNumberDisabled
    }
}
export default useSendGroupSms