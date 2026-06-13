import ExpenceItem from "./ExpenceItem"

const ExpenceList = ({ expences, deleteExpence }) => {
    if (!expences || expences.length === 0) {
        return <p className="not-expence">No Expenses Yet</p>;
    }
    console.log(expences);
    return (
        <>
            <div className="expence-list">
                {
                    expences?.map((item) => (
                        <ExpenceItem
                            key={item.id}
                            item={item}
                            deleteExpence={deleteExpence}
                        />
                    ))
                }

            </div>
        </>
    )
}

export default ExpenceList