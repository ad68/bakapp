import useChildren from "./useChildren"
import ChildrenBox from './components/ChildrenBox'
import ListLoader from "@/components/kit/ListLoader"
import PageTitle from "@/components/kit/PageTitle"
export default function Index({ goToOverview }: any) {
    const { employee, imageList, listLoading } = useChildren()
    return <>
        <PageTitle title="مدارک فرزندان" action={goToOverview} />
        {listLoading ? <div className="flex justify-center"><ListLoader /></div> : <>
            {employee?.numberChildren && employee?.numberChildren >= 1 && <ChildrenBox imageList={imageList} imageTitle="1_childPersonnelCertificateFirstPicture" child={1} goToOverview={goToOverview} />}
            {employee?.numberChildren && employee?.numberChildren >= 2 && <ChildrenBox imageList={imageList} imageTitle="2_childPersonnelCertificateFirstPicture" child={2} goToOverview={goToOverview} />}
            {employee?.numberChildren && employee?.numberChildren >= 3 && <ChildrenBox imageList={imageList} imageTitle="3_childPersonnelCertificateFirstPicture" child={3} goToOverview={goToOverview} />}
            {employee?.numberChildren && employee?.numberChildren >= 4 && <ChildrenBox imageList={imageList} imageTitle="4_childPersonnelCertificateFirstPicture" child={4} goToOverview={goToOverview} />}
            {employee?.numberChildren && employee?.numberChildren >= 5 && <ChildrenBox imageList={imageList} imageTitle="5_childPersonnelCertificateFirstPicture" child={5} goToOverview={goToOverview} />}
        </>}

    </>
}
