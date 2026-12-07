function ReadInput({label, value}) {
    return(
        <div style={{marginBottom: "10px"}}>
            <label>{label}:</label>
            <input type="text" name={label} value={value} readOnly/>
        </div>
    )
}

export default ReadInput