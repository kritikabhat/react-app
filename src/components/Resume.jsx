/**
 * edit button will display Education, fields will be pouplated with selected Obj value
 * then handleEducation will edit values in that obj
 * 
 * before all that, Add should also reset the fields 
 */

function Degree({degreeKey, schoolName, degreeName, gradYear}) {    
    return (
        <div id="degreeKey">
            <p>School Name: {schoolName}</p>
            <p>Degree Name: {degreeName}</p>
            <p>Graduation Year: {gradYear}</p>
            <button type="button">Edit</button>
        </div>
    )
}

function Resume({ degreeKey, introduction, education }) {
    const { fullName, email, phone } = introduction
    
    return (<>
    <h1>Resume</h1>
    <h3>Introduction</h3>
    <p>Name: {fullName}</p>
    <p>Email: {email}</p>
    <p>Phone: {phone}</p>
    <h3>Education</h3>
    {
        education.map(degree => {
            console.log("This method")
            const { schoolName, degreeName, gradYear } = degree
            return <Degree key={degreeKey} degreeKey={degreeKey} schoolName={schoolName} degreeName={degreeName} gradYear={gradYear} />
        })
    }
    </>)
}

export default Resume