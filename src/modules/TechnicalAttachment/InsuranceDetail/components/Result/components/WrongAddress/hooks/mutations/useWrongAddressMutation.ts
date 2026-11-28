import { useMutation } from '@tanstack/react-query'
import { wrongAddress } from '../../api/wrongAddress'
const useWrongAddressMutation = () => {
    return useMutation({
        mutationFn: wrongAddress,
    })
}
export default useWrongAddressMutation