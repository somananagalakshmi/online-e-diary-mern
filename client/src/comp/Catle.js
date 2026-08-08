import React, { useEffect} from 'react';
import Chart from 'chart.js/auto';
import "chartjs-adapter-moment"

const CatleDetails = ({ Catle }) => {

  useEffect(() => {
    const ctx = document.getElementById('graph'+Catle._id)

    const keyValues=()=>{
      let keys=[]
      let values=[]
      Catle.milkProduced.forEach((val)=>{
        keys.push(Object.keys(val)[0])
        values.push(Object.values(val)[0])
      })
      console.log(keys,values)
      return [keys , values]
    }

    const [keys,values] = keyValues()

    const workData = {
      labels: keys,
      datasets: [
        {
          label: 'Milk Produced',
          borderColor: 'rgb(54, 162, 235)',
          data: values,
        },
      ],
    };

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
    return ()=>{
        x.destroy()
    }
  }, []);

  return (
    <div className="card">
      <div className="card-body d-flex justify-content-evenly">
        <div>
          <h5 className="card-title">Id :{Catle._id}</h5>
          <p className="card-text">Breed: {Catle.breed}</p>
          <p className="card-text">Health: {Catle.health}</p>
        </div>
        <div>
          <h6 className="card-subtitle mb-2 text-muted">Milk Produced (Last Week)</h6>
          <canvas id={"graph"+Catle._id} width={400} height={200}></canvas>
        </div>
      </div>
    </div>
  );
};

export default CatleDetails;
