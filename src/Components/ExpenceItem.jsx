const ExpenceItem = ({ item, deleteExpence }) => {
    return (
        <>
            <div className="expnece-item">
                <h5>{item.expenceTitle}</h5>
                <span>₹ {item.amount}</span>
                <span onClick={() => deleteExpence(item.id)}>X</span>
            </div>
        </>
    )
}

export default ExpenceItem