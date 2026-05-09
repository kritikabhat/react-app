import Resume from './Resume.jsx'
import { useState } from 'react'

function Introduction({ handleResume, handleIntroduction }) {

    return (
    <>
    <h1>Hello!</h1>
    <form onSubmit={handleResume}>
        <label>
            Full Name
            <input type="text" id="fullName" name="fullName" onChange={handleIntroduction}/>
        </label>
        <label>
            Email
            <input type="email" id="email" name="email"/>
        </label>
        <label>
            Phone
            <input type="tel" id="phone" name="phone"/>
        </label>
        <button type="submit">Submit</button>
    </form>
    </>)
}

export default Introduction