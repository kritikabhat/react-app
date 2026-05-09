function Introduction({ handleResume, handleIntroduction }) {

    return (
    <>
    <h2>Enter Introduction</h2>
    <form>
        <label>
            Full Name
            <input type="text" id="fullName" name="fullName" onChange={handleIntroduction}/>
        </label>
        <label>
            Email
            <input type="email" id="email" name="email" onChange={handleIntroduction} />
        </label>
        <label>
            Phone
            <input type="tel" id="phone" name="phone" onChange={handleIntroduction} />
        </label>
    </form>
    </>)
}

export default Introduction