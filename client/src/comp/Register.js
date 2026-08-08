import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
    const [name,setName]= useState("")
    const [ email,setEmail] = useState("")
    const [password,setPassword] =useState("")
    const [address,setAddress] = useState("")
    const handleRegister = (e) => {
    e.preventDefault()

    console.log("REGISTER BUTTON CLICKED")
    console.log({
        name,
        email,
        password,
        address
    })

    axios.post('https://online-e-diary-mern.onrender.com/register', {
        name: name,
        email: email,
        password: password,
        address: address
    })
    .then(res => {
        console.log("SERVER RESPONSE:", res.data)
        alert(res.data.message)
    })
    .catch(err => {
        console.log("REGISTER ERROR:", err)
        alert("Registration failed. Check Console.")
    })
}
    return (
        <div className='cointainer'>
            <div className='row vh-100 justify-content-center align-items-center'>
                <div className='col-4'>
                    <div className="mb-3">
                        <h1>Register</h1>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlInput1" className="form-label">Name</label>
                        <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="Full Name" onChange={e=>setName(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlTextarea1" className="form-label ">Email</label>
                        <input type="text" className="form-control" id="exampleFormControlTextarea1" placeholder='abc@gmail.com' onChange={e=>setEmail(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlTextarea1" className="form-label"> Password</label>
                        <input className="form-control" type='password' id="exampleFormControlTextarea1" placeholder='Password' onChange={e=>setPassword(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlTextarea1" className="form-label">Address</label>
                        <textarea className="form-control" id="exampleFormControlTextarea1" placeholder='Enter your Address' rows="3" onChange={e=>setAddress(e.target.value)}></textarea>
                    </div>
                    <div className="mb-3">
                        <button className='btn btn-secondary w-100' onClick={e=>handleRegister(e)}> Register</button>
                    </div>
                    <div className="mb-3">
                        <p>Alredy have an have account <Link to='/Login'>Login</Link></p>
                    </div>
                </div>
            </div>

        </div>
    )
}
