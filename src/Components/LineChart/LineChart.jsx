
import {Line} from "react-chartjs-2";
import {Chart as ChartJS, LinearScale,CategoryScale,PointElement,LineElement,Title,Legend,Tooltip} from "chart.js"

ChartJS.register(
    LinearScale,
    CategoryScale,
    PointElement,
    LineElement,
    Title,
    Legend,
    Tooltip
)

import "./LineChart.css"

function LineChart(){

 const options={
    responsiveness:true,
    maintainAspectRatio:false,

    plugins:{
        legend:{
            display:false,
        }
    }

 };

 const  data={
        labels:[
            "January",
            "February",
            "March",
            "April",
            "May",
            "June"
        ],
        
        datasets:[
            {
            label:"Total Sales Revenue Between January and June 2026 in Naira",
            data:[120000,134000,131000,102000,159000,121000],
            borderColor:"green",
            backgroundColor:"lightgreen",
            tension:0.4,
            pointRadius:5,
            pointBackgroundColor:"green"

            }
        ]
    
    }

    return(
        <section>
            <Line data={data} options={options}/>
        </section>
    )
}

export default LineChart