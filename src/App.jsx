import { useState,useEffect } from 'react'

import './App.css'

function App() {
const [list,setlist]=useState([])
useEffect(()=>{
fetch("https://dummyjson.com/quotes")
.then(res=> res.json() )
.then(data=> {let firstten = data.quotes.slice(0,10)
  setlist(firstten)
})

},[])

return(
  <div>
    {list.map((obj)=>{
      return <><h1 key={obj.id}>{obj.quote}</h1><hr /></>
    })}
  </div>
)
}

export default App
