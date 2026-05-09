import { useState } from 'react'
import Introduction from './Introduction.jsx'
import Resume from './Resume.jsx'

export default function Entry() {
  const [showResume, setShowResume] = useState(false)
  const initialIntroduction = {
    fullName: "John Smith",
    email: "john.smith@somemail.com",
    phone: "+1 234 567 8901"
  }
  const [introduction, setIntroduction] = useState(initialIntroduction)

  function handleResume(e) {
    e.preventDefault()
    setShowResume(!showResume)
  }

  function handleIntroduction(e) {
    const { name, value } = e.target
    setIntroduction({...introduction, [name]: value})
    console.log(introduction)
  }

  return (<>
    <Introduction handleResume={handleResume} handleIntroduction={handleIntroduction} />
    {(showResume) && <Resume introduction={introduction} />}
  </>)
}
