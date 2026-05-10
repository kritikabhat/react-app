import { useState } from 'react'
import Introduction from './Introduction.jsx'
import Resume from './Resume.jsx'
import Education from './Education.jsx'

export default function Entry() {
  const [degreeKey, setDegreeKey] = useState(0)
  const [showResume, setShowResume] = useState(false)
  const initialIntroduction = {
    fullName: "",
    email: "",
    phone: ""
  }
  const [introduction, setIntroduction] = useState(initialIntroduction)
  function handleResume(e) {
    // console.log(e.target.textContent) // This prints all Intro fields 
    e.preventDefault() // maybe delete this?
    setShowResume(!showResume)
  }
  function handleIntroduction(e) {
    const { name, value } = e.target
    setIntroduction({...introduction, [name]: value})
  }
  const newDegree = {
    schoolName: "",
    degreeName: "",
    gradYear: ""
  }
  const [education, setEducation] = useState([newDegree])

  function handleEducation(e) {
    const { name, value } = e.target

    if (education.length > degreeKey) {
      setEducation(education.map((item, i) =>
      (i === degreeKey) 
        ? { ...item, [name]: value }
        : item
      ))
    } else {
      setEducation([...education, newDegree])
    }
  }

  console.log("key outside " + degreeKey)
  console.log("Current education: ")
  console.log(education)
  
  function handleAdd(e) {
    // resetForm()
    setDegreeKey(degreeKey + 1)
  }
  function resetForm() {

  }

  return (<>
    <Introduction handleIntroduction={handleIntroduction} />
    <Education showHideBtnText={showResume} handleResume={handleResume} handleEducation={handleEducation} handleAdd={handleAdd} />
    {(showResume) && <Resume degreeKey={degreeKey} introduction={introduction} education={education} />}
  </>)
}
