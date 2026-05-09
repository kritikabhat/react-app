/**
 * Call Degree for each educational experience.
 * Display in ul? And each ul has an Edit button???
 * But then the ul would need to be dynamically added because how would one 
 * know how many degrees?
 * 
 * It is better to have one input section with add button.
 * And then resume area can dynamically add ul for each degree
 * and each ul would have its own button to edit. That is way better 
 */

function Education({ showHideBtnText, handleResume, handleEducation, handleAdd }) {

    return (
    <>
    <h2>Enter Education:</h2>
    <form onSubmit={handleResume}>
        <label>
            School Name
            <input type="text" id="schoolName" name="schoolName" onChange={handleEducation}/>
        </label>
        <label>
            Degree Name
            <input type="text" id="degreeName" name="degreeName" onChange={handleEducation} />
        </label>
        <label>
            Graduation Year
            <input type="number" id="gradYear" name="gradYear" onChange={handleEducation} />
        </label>
        <button type="button" onClick={handleAdd}>Add</button>
        <button type="submit">
            { showHideBtnText === false ? "Show Resume" : "Hide Resume" }
        </button>
    </form>
    </>)
}

export default Education