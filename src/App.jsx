import React, { useState } from 'react'
import Contact from './components/ContactCards.jsx'

const App = () => {
  const sumbitcontroller = (e) => {
    e.preventDefault();
    let userdatabase = [...allusernames];
    userdatabase.push(Username);
    setallusernames(userdatabase);
    console.log(userdatabase);
    
    setUsername('')
  }
    const [Username, setUsername] = useState('')

  const [allusernames, setallusernames] = useState([]);
  return (
    <div className='parent p-1.5'>
      <div className="top w-full bg-[#3333336c] p-2 flex rounded-sm">
        <form onSubmit={(e) => {
          sumbitcontroller(e)
        }}>
          <input 
          type="text"
          className='rounded border-1 py-1 w-100 px-2'
          required
          value={Username}
          onChange={(elem)=>{
            setUsername(elem.target.value)
            
          }}
           />
           <button className='m-1 px-9 py-1 bg-green-800 text-white rounded-sm'>Submit</button>
        </form>
      </div>

      <div className="subparent flex gap-2 flex-wrap">
      {allusernames.map((e) => {
        return <Contact user = {e}/>
      })}
      </div>
    </div>
  )
}

export default App
