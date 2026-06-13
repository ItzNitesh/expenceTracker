import { useEffect, useState } from "react"
import ExpenceForm from "../Components/ExpenceForm"
import ExpenceList from "../Components/ExpenceList"

const Layout = () => {

    const [expences, setExpence] = useState(() => {
        const saveData = localStorage.getItem("expencesdata");

        if (!saveData || saveData === "undefined") {
            return [];
        }

        return JSON.parse(saveData);
    });

    useEffect(() => {
        localStorage.setItem("expencesdata", JSON.stringify(expences))
    }, [expences])

    console.log("Layout", expences);
    const addExpence = (expence) => {
        setExpence((prev) => [...prev, expence])
    }

    const deleteExpence = (id) => {
        setExpence((prev) =>
            prev.filter((deleteItem) => deleteItem.id !== id)
        );
    };

const totalEcpenses = expences.reduce((sum, item)=>sum + item.amount,0)
    return (
        <>
            <section>
                <div className="layout-container">
                    <div>
                        <h1>Expence Tracker</h1>
                        <ExpenceForm onAddExpence={addExpence} />
                        <h2>Total Expence: ₹ {totalEcpenses.toFixed(2)}</h2>
                        <ExpenceList expences={expences} deleteExpence={deleteExpence} />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Layout