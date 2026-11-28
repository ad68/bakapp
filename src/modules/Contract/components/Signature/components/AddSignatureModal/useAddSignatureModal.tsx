import { toastError } from '@/components/kit/toast';
import { useRef } from 'react'


const useAddSignatureModal = ({ saveSign }: any) => {
  const sigPad = useRef<any>(null);
  const clear = () => {
    sigPad.current?.clear();
  }

  const save = () => {
    if (sigPad.current) {
      const signatureData = sigPad.current.toDataURL("image/png");

      if (sigPad.current.isEmpty()) {
        toastError("امضای خود را وارد کنید")
      }
      else {

        saveSign(signatureData)
      }
    }
  };
  return {
    clear,
    save,
    sigPad
  }
}
export default useAddSignatureModal