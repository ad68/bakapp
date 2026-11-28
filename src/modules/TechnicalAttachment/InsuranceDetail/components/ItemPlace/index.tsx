
/* import { ListIcon } from '@/assets/icons/ListIcon' */

import useItemPlace from './itemPlace.biz'
/* import InsuranceInfo from './components/InsuranceInfo' */
import Card from './components/Card'
import ListLoader from '@/components/kit/ListLoader'
export default function Index() {
    const { data, loading, placeModal } = useItemPlace()
    return <section className='pb-[100px]'>
        <section className='flex justify-center mt-5'>
            {loading && <ListLoader />}
        </section>
        {!loading && data?.map((item: any) => (<Card key={item?.policyItemId} item={item} lat={placeModal.latitude} lng={placeModal.longitude} />))}
    </section>
}
