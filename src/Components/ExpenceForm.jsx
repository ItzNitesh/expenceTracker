import { useRef, useState } from "react"

const ExpenceForm = ({ onAddExpence }) => {
    const [expenceTitle, setExpenceTitle] = useState("")
    const [expenceAmt, setExpenceAmt] = useState("")

    const titleRef = useRef()

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!expenceTitle || !expenceAmt) return ("Please Fill All Fields!");
        const newExpence = {
            id: Date.now(),
            expenceTitle,
            amount: parseFloat(expenceAmt),
        }

        onAddExpence(newExpence)
        setExpenceTitle("")
        setExpenceAmt("")
        titleRef.current.focus()
    }
    return (
        <>
            <form action="" className="expence-form" onSubmit={handleSubmit}>
                <input type="text" name="name" id="expenceTitle" placeholder="Expence Title" value={expenceTitle} onChange={(e) => setExpenceTitle(e.target.value)} ref={titleRef} />
                <input type="number" name="number" id="number" placeholder="Amount ₹" value={expenceAmt} onChange={(e) => setExpenceAmt(e.target.value)} />
                <button type="submit">Add Expence</button>
            </form>
        </>
    )
}

export default ExpenceForm