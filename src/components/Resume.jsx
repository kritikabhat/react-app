function Resume({ introduction }) {
    const { fullName, email, phone } = introduction

    return (<>
    <h1>Resume</h1>
    <h3>Introduction</h3>
    <p>Name: {fullName}</p>
    <p>Email: {email}</p>
    <p>Phone: {phone}</p>
    </>)
}

export default Resume