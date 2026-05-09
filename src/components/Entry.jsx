import { useState } from 'react'
import Introduction from './Introduction.jsx'
import Resume from './Resume.jsx'
import Education from './Education.jsx'

/**
 * You NEED to reset the values in the fields because otherwise you can't 
 * add multiple objects for education!!!
 * 
 * Use an Add button instead to submit values.
 * Change Submit to Show/Hide Resume
 * 
 *  */

export default function Entry() {
  const [showResume, setShowResume] = useState(false)
  const initialIntroduction = {
    fullName: "",
    email: "",
    phone: ""
  }
  const [introduction, setIntroduction] = useState(initialIntroduction)
  const initialEducation = [{
    degreeNumber: 0,
    schoolName: "",
    degreeName: "",
    gradYear: ""
  }]

  const [education, setEducation] = useState(initialEducation)

  // When I click the submit button, the target is every field in the form
  // e.target.textContent is School name, degree name, graduation year, submit
  // Maybe because the submit button is on the form and not on the fields
  
  // I want to change onSubmit to the button as it should & then use 
  // another button on form to do the manual reset on all fields???
  // It won't let me do that, but it says I can add other buttons and those 
  // buttons can work on the buttons directly. :/

  // This button is not even updating the Resume fields
  // That is done by handleIntro and handleEdu. this is just showing the resume
  // Ideally it should not even be a submit button!!!

  function handleResume(e) {
    console.log(e.target.textContent) // This prints all Intro fields 
    e.preventDefault() 
    setShowResume(!showResume)
  }

  function handleIntroduction(e) {
    const { name, value } = e.target
    setIntroduction({...introduction, [name]: value})
    console.log(introduction)
  }

// We can't add an Obj to the array using this since it edits fields individually
// The adding to array needs to be done in the "Add" button

  function handleEducation(e) {
    // This will just edit existing array values
    // Currently it does only 0 index, we need to pass index to update this
    const { name, value } = e.target
    setEducation(education.map(degree => 
      degree["degreeNumber"] === 0 ? {...degree, [name]: value} : degree
    ) )

  }
  // This will reset the forms once information is added
  function resetForm() {

  }
  function handleAdd() {

  }

  return (<>
    <Introduction handleIntroduction={handleIntroduction} />
    <Education showHideBtnText={showResume} handleResume={handleResume} handleEducation={handleEducation} handleAdd={handleAdd} />
    {(showResume) && <Resume introduction={introduction} />}
  </>)
}
