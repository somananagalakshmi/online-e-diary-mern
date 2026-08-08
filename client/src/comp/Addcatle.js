import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Addcatle() {
    const [name,setName]= useState("")
    const [breed,setBreed] = useState("")
    const [milkProduced,setMilk]=useState(0)
    const [health,setHealth]= useState("")
    const handleAdd =(e)=>{
        e.preventDefault()
        axios.post('https://online-e-diary-mern.onrender.com/addcattle',{token:localStorage.getItem('token'),
        cattleName:name,
        health:health,
        breed:breed,
        milkProduced:parseInt(milkProduced)
        })
        .then(res=>{
            alert(res.date)
            console.log(res.data)
        })
        .catch(err=>{
            console.log(err)
        })
    }
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <Link className="navbar-brand" to="/dashboard">Farmer Dashboard</Link>
          <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav"
            aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mr-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/addCatle">Add Catle</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/update">Update Work</Link>
              </li>
            </ul>
          </div>
        </nav>
        <div className='cointainer'>
            <div className='row vh-100 justify-content-center align-items-center'>
                <div className='col-4'>
                <div className="mb-3">
                        <h1>Add new Cattle</h1>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlInput1" className="form-label">Name</label>
                        <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="catle Name" onChange={e=>setName(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlTextarea1" className="form-label ">Breed</label>
                        <input type='text'onChange={e=>setBreed(e.target.value)} className="form-control" placeholder='Breed'/>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlTextarea1" className="form-label"> Milk Produced</label>
                        <input type='text' onChange={e=>setMilk(e.target.value)} className="form-control" placeholder='Milk Produced'/>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlTextarea1" className="form-label"> Health</label>
                        <input type='text' className="form-control" onChange={e=>setHealth(e.target.value)}  placeholder='Health condition'/>
                    </div>
                    <div className="mb-3">
                        <button className='btn btn-secondary w-100' onClick={e=>handleAdd(e)}> Add catle</button>
                    </div>
                </div>
            </div>

        </div>
    </div>
    )
}
