
import { useEffect, useRef, useState } from 'react'
import CustomTextBox from '../CustomTextBox'
type OtpType = {
  setActiveCode: (code: string) => void
  login: any
  activeCode: string
}
export default function OtpInputs({ setActiveCode, login, activeCode }: OtpType) {
  const firstRef = useRef<HTMLInputElement | null>(null)
  const secondRef = useRef<HTMLInputElement | null>(null)
  const thirdRef = useRef<HTMLInputElement | null>(null)
  const fourthRef = useRef<HTMLInputElement | null>(null)

  const [firstOtp, setFirstOtp] = useState('')
  const [secondOtp, setSecondOtp] = useState('')
  const [thirdOtp, setThirdOtp] = useState('')
  const [fourthOtp, setFourthOtp] = useState('')


  useEffect(() => {
    if (secondOtp) {
      thirdRef.current?.focus()
    } else {
      firstRef.current?.focus()
    }
  }, [secondOtp])

  useEffect(() => {
    if (thirdOtp) {
      fourthRef.current?.focus()
    } else {
      secondRef.current?.focus()
    }
  }, [thirdOtp])





  useEffect(() => {
    if (!firstOtp) {
      firstRef.current?.focus()
    } else {
      secondRef.current?.focus()
    }
  }, [firstOtp])

  useEffect(() => {
    if (firstOtp && secondOtp && thirdOtp && fourthOtp) {
      setActiveCode(firstOtp.concat(secondOtp, thirdOtp, fourthOtp))
      if (activeCode) {
        login()
      }
    } else {
      setActiveCode('')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firstOtp, secondOtp, thirdOtp, fourthOtp, setActiveCode])
  useEffect(() => {
    if (firstOtp && secondOtp && thirdOtp && fourthOtp) {
      setActiveCode(firstOtp.concat(secondOtp, thirdOtp, fourthOtp))
      if (activeCode) {
        login()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCode])
  return (
    <section className='flex justify-center gap-2 mt-2'>

      <CustomTextBox
        ref={fourthRef}
        maxLength={1}
        inputMode="numeric"
        className='w-[52px] h-[52px] !text-[36px] text-[#40455b] font-bold text-center'
        placeholder=' '
        value={fourthOtp}
        onChange={(e: any) => {
          const value = e.replace(/\D/g, '')
          setFourthOtp(value)
        }}
      />
      <CustomTextBox
        ref={thirdRef}
        maxLength={1}
        inputMode="numeric"
        className='w-[52px] h-[52px] !text-[36px] text-[#40455b] font-bold text-center'
        placeholder=' '
        value={thirdOtp}
        onChange={(e: any) => {
          const value = e.replace(/\D/g, '')
          setThirdOtp(value)
        }}
      />
      <CustomTextBox
        ref={secondRef}
        maxLength={1}
        inputMode="numeric"
        className='w-[52px] h-[52px] !text-[36px] text-[#40455b] font-bold text-center'
        placeholder=' '
        value={secondOtp}
        onChange={(e: any) => {
          const value = e.replace(/\D/g, '')
          setSecondOtp(value)
        }}
      />
      <CustomTextBox
        maxLength={1}
        ref={firstRef}
        inputMode="numeric"
        className='w-[52px] h-[52px] !text-[36px] text-[#40455b] font-bold text-center'
        placeholder=' '
        onChange={(e: any) => {
          const value = e.replace(/\D/g, '')
          setFirstOtp(value)
        }}
      />
    </section>
  )
}
