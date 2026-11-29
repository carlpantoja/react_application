function Buttons({clssName, eventClick, arrVals}) {
    const values = arrVals

    return values.map((obj, index) => {
        return <button className={clssName} key={index} value={obj} onClick={eventClick}>{obj}</button>
    })
}

export default Buttons