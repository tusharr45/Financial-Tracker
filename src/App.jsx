import { useState } from "react";
import "./App.css";

function App(){

const [role,setRole]=useState("viewer")
const [dark,setDark]=useState(false)

const [transactions,setTransactions]=useState([

{id:1,date:"2026-04-01",amount:10000,category:"Salary",type:"income"},
{id:2,date:"2026-04-02",amount:500,category:"Food",type:"expense"},
{id:3,date:"2026-04-03",amount:2000,category:"Shopping",type:"expense"}

])

const [amount,setAmount]=useState("")
const [category,setCategory]=useState("")
const [type,setType]=useState("expense")
const [search,setSearch]=useState("")

const income=transactions
.filter(t=>t.type==="income")
.reduce((a,t)=>a+t.amount,0)

const expense=transactions
.filter(t=>t.type==="expense")
.reduce((a,t)=>a+t.amount,0)

const balance=income-expense

const filtered=transactions.filter(t=>
t.category.toLowerCase()
.includes(search.toLowerCase())
)

function addTransaction(){

if(amount==="" || category===""){

alert("Enter details")

return

}

const newTransaction={

id:Date.now(),
date:new Date().toISOString().slice(0,10),
amount:Number(amount),
category,
type

}

setTransactions([...transactions,newTransaction])

setAmount("")
setCategory("")

}

function deleteTransaction(id){

setTransactions(
transactions.filter(t=>t.id!==id)
)

}

return(

<div className={dark ? "container dark" : "container"}>

<div className="topbar">

<h1>🏦 Finance Dashboard</h1>

<div>

<select
onChange={(e)=>setRole(e.target.value)}
>

<option value="viewer">Viewer</option>

<option value="admin">Admin</option>

</select>

<button
className="toggle"
onClick={()=>setDark(!dark)}
>

{dark ? "☀ Light" : "🌙 Dark"}

</button>

</div>

</div>

<div className="cards">

<div className="card">

<h3>💰 Balance</h3>

<p>₹{balance}</p>

</div>

<div className="card">

<h3>📈 Income</h3>

<p className="green">

₹{income}

</p>

</div>

<div className="card">

<h3>📉 Expense</h3>

<p className="red">

₹{expense}

</p>

</div>

</div>

<h2>💳 Transactions</h2>

<input

placeholder="Search category"

onChange={(e)=>setSearch(e.target.value)}

/>

<table>

<thead>

<tr>

<th>Date</th>
<th>Amount</th>
<th>Category</th>
<th>Type</th>

{role==="admin" && <th>Action</th>}

</tr>

</thead>

<tbody>

{filtered.map(t=>(

<tr key={t.id}>

<td>{t.date}</td>

<td>₹{t.amount}</td>

<td>{t.category}</td>

<td
className={
t.type==="income"
?
"green"
:
"red"
}
>

{t.type}

</td>

{role==="admin" && (

<td>

<button
className="delete"
onClick={()=>deleteTransaction(t.id)}
>

Delete

</button>

</td>

)}

</tr>

))}

</tbody>

</table>

{filtered.length===0 && (

<div style={{textAlign:"center"}}>

<img
src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
width="120"
/>

<p>No transactions found</p>

</div>

)}

{role==="admin" && (

<div className="form">

<h3>➕ Add Transaction</h3>

<input

type="number"

placeholder="Amount"

value={amount}

onChange={(e)=>setAmount(e.target.value)}

/>

<input

placeholder="Category"

value={category}

onChange={(e)=>setCategory(e.target.value)}

/>

<select

onChange={(e)=>setType(e.target.value)}

>

<option value="expense">

Expense

</option>

<option value="income">

Income

</option>

</select>

<button
onClick={addTransaction}
>

Add

</button>

</div>

)}

<h2>📊 Insights</h2>

<p>Total Transactions: {transactions.length}</p>

<p>

Total Income:

<span className="green">

₹{income}

</span>

</p>

<p>

Total Expense:

<span className="red">

₹{expense}

</span>

</p>

</div>

)

}

export default App;