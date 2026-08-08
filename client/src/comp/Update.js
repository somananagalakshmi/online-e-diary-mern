import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Update() {
    const [cattleId,setCattle] =useState("")
    const [milk, setmilk] = useState("")
    const [grass, setGrass] = useState("")
    const [health, setHealth] = useState("")
    const [date, setDate] = useState("")
    const [data, setData] = useState([])
    const handleUpdate = (e) => {
        e.preventDefault()
        axios.post('https://online-e-diary-mern.onrender.com/updateAnalytics', { token: localStorage.getItem('token'),cattleId:cattleId,data:{grass:grass,health:health},milk:milk,date:date})
        .then(res=>{
            console.log(res.data)
            alert(res.date)
        })
        .catch(err=>{
            console.log(err)
        })
        setmilk("")
        setGrass("")
        setHealth("")
        setDate("")
        setData([])
    }
    useEffect(() => {
        axios.post('https://online-e-diary-mern.onrender.com/getMyCattles', { token: localStorage.getItem('token') })
            .then(res => {
                setData(res.data)
            })
            .catch(err => {
                console.log(err)
            })
    }, [data])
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
                            <h1>Update Analytics</h1>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Choose cattle</label>
                            <select className="form-select form-select-sm" aria-label=".form-select-sm example" onChange={e=>setCattle(e.target.value)}>
                                <option value="" >Open this select menu</option>
                                {
                                    data.map(record=>{
                                        return(
                                            <option key={record._id} value={record._id}>{record.cattleName}</option>
                                        )
                                    })
                                }
                            </select>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlInput1" className="form-label">Milk</label>
                            <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="Total milk given" onChange={e => setmilk(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlTextarea1" className="form-label ">Grass</label>
                            <input className="form-control" type='text' id="exampleFormControlTextarea1" placeholder='Amount of grass feeden' onChange={e => setGrass(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlTextarea1" className="form-label ">Health</label>
                            <input className="form-control" type='text' id="exampleFormControlTextarea1" placeholder='Health condition' onChange={e => setHealth(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlTextarea1" className="form-label ">Date</label>
                            <input className="form-control" type="date" id="exampleFormControlTextarea1" placeholder='Date' onChange={e => setDate(e.target.value)} />
                        </div>

                        <div className="mb-3">
                            <button className='btn btn-secondary w-100' onClick={e => handleUpdate(e)}>Update</button>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}
