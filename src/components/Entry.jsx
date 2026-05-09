import { useState } from 'react'
import Introduction from './Introduction.jsx'
import Resume from './Resume.jsx'

export default function Entry() {
  const [showResume, setShowResume] = useState(false)
  const initialGeneralInfo = {
    fullName: "John Smith",
    email: "john.smith@somemail.com",
    phone: "+1 234 567 8901"
  }
  const [generalInfo, setGeneralInfo] = useState(initialGeneralInfo)

  function handleResume(e) {
    e.preventDefault()
    setShowResume(!showResume)
  }

  function handleGeneralInfo(e) {
    const { name, value } = e.target
    setGeneralInfo({...generalInfo, [name]: value})
  }

  return (<>
    <Introduction handleResume={handleResume} handleGeneralInfo={handleGeneralInfo} />
    {(showResume) && <Resume />}
  </>)
}
