import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
export default function Login() {
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const navigator = useNavigate()
    const api = axios.create({baseURL:`https://online-e-diary-mern.onrender.com/`})
    const handleLogin =(e)=>{
        e.preventDefault()
        api.post('/login',{email:email,password:password})
        .then(res=>{
            if(res.data.auth){
                localStorage.setItem('token',res.data.token)
                return navigator('/dashboard')
            }
            alert(res.data.message)
        })
        .catch(err=>{
            console.log(err)
            alert("Network error")
        })
    }
    return (
      
        <div className='cointainer'>
            <div className='row vh-100 justify-content-center align-items-center'>
                <div className='col-4'>
                    <div className="mb-3">
                        <h1>Login</h1>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlInput1" className="form-label">Email</label>
                        <input type="email" className="form-control" id="exampleFormControlInput1" placeholder="abc@gmail.com"  onChange={e=>setEmail(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlTextarea1" className="form-label ">Password</label>
                        <input className="form-control" type='password' id="exampleFormControlTextarea1" placeholder='Password' onChange={e=>setPassword(e.target.value)}/>
                    </div>
                    
                    <div className="mb-3">
                        <button className='btn btn-secondary w-100' onClick={e=>handleLogin(e)}>Login</button>
                    </div>
                    <div className="mb-3">
                        <p>Don't have account <Link to='/register'>Register</Link></p>
                    </div>
                </div>
            </div>

        </div>
    )
}
