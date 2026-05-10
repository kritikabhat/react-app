function Degree({i, schoolName, degreeName, gradYear}) {    
    return (
        <div id={i}>
            <p>School Name: <span>{schoolName}</span></p>
            <p>Degree Name: <span>{degreeName}</span></p>
            <p>Graduation Year: <span>{gradYear}</span></p>
        </div>
    )
}

function Resume({ introduction, education }) {
    const { fullName, email, phone } = introduction
    
    return (<>
    <h1>Resume</h1>
    <h3>Introduction</h3>
    <p>Name: {fullName}</p>
    <p>Email: {email}</p>
    <p>Phone: {phone}</p>
    <h3>Education</h3>
    {
        education.map((degree, i) => {
            const { schoolName, degreeName, gradYear } = degree
            return <Degree key={i} i={i} schoolName={schoolName} degreeName={degreeName} gradYear={gradYear} />
        })
    }
    </>)
}

export default Resume