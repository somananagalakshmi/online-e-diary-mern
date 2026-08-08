import React, { useState,useEffect } from 'react';
import CatleDetails from './Catle';
import Chart from 'chart.js/auto';
import "chartjs-adapter-moment"
import { Link } from 'react-router-dom';
import axios from 'axios';

const ManagerDashboard = () => {
  const [selectedCatle ,setSelectedCatle] = useState(null);
  const [Catles,setCatles] = useState([])
  // Sample Catle data
  // const Catles = [
  //   { id: 1, breed: 'Murra',health:"good",milkProduced:[{'2024-02-01':10}, {'2024-02-02':29}, {'2024-02-03':10}, {'2024-02-04':92}, {'2024-02-05':30}]},
  //   { id: 2, breed: 'Murra',health:"good",milkProduced:[{'2024-02-01':10}, {'2024-02-02':29}, {'2024-02-03':10}, {'2024-02-04':92}, {'2024-02-05':30}]},
  //   // Add more Catle data as needed
  // ];

  function addDicts(dicts) {
    const result = {};
    console.log(dicts)
    dicts.forEach(dict => {
        (dict.milkProduced).forEach((val) => {
          let key=Object.keys(val)[0]
          let value = parseInt(val[key])
          // console.log(key,'hii',value)
            if (result[key] === undefined) {
                result[key] = value;
            } else {
                result[key] += parseInt(value);
            }
        });
    });
    console.log(result)    
    return result;
}

  useEffect(()=>{
    axios.post('https://online-e-diary-mern.onrender.com/getMyCattles',{token:localStorage.getItem('token')})
    .then(res=>{
      setCatles(res.data)
      console.log(res.data)
    })
    .catch(err=>{
      console.log(err)
    })
  },[])
  useEffect(() => {
    // Chart.js initialization
    
    const data = addDicts(Catles)
    const workData = {
      labels: Object.keys(data),
      datasets: [
        {
          label: 'Milk Produced',
          borderColor: 'rgb(54, 162, 235)',
          data: Object.values(data),
        },
      ],
    };
    const ctx = document.getElementById('analyticsChart');
    const x = new Chart(ctx, {
      type: 'line',
      data: workData,
      options: {
        scales: {
          x: {
            type: 'time',
            time: {
              unit: 'day',
              displayFormats: {
                day: 'MMM D',
              },
            },
            title: {
              display: true,
              text: 'Date',
            },
          },
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'milk Produced',
            },
          },
        },
      },
    });
    return ()=>{x.destroy()}
  }, [Catles]); // Empty dependency array ensures this effect runs only once, similar to componentDidMount

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <Link className="navbar-brand" href="/dashboard">Farmer Dashboard</Link>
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

      <div className="container mt-4">
        <div className="row">
          <div className="col-md-3">
            <h5>Breeds</h5>
            <ul className="list-group">
              {Catles.map(Catle => (
                <li key={Catle._id} className="list-group-item" onClick={() => setSelectedCatle(Catle.breed)}>
                  {Catle.breed}
                </li>
              ))}
              <li key={null} className="list-group-item" onClick={() => setSelectedCatle(null)}>
                  All Catle
                </li>
            </ul>
          </div>
          <div className="col-md-9">
            <h3>{selectedCatle ? `${selectedCatle}` : 'All Catles'}</h3>
            <div className="row">
              {selectedCatle
                ? Catles
                    .filter(Catle => Catle.breed === selectedCatle)
                    .map(Catle => (
                      <CatleDetails Catle={Catle} key={Catle._id}></CatleDetails>
                    ))
                : Catles.map(Catle => (
                  <CatleDetails Catle={Catle} key={Catle._id}></CatleDetails>
                  ))}
            </div>
          </div>
        </div>
        <div className="row mt-4 justify-content-center">
          <div className="col-10 text-center">
            <h2>Overall Milk Produced by all Catle</h2>
            <canvas id="analyticsChart" ></canvas>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
