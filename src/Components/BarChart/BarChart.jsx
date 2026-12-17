import {Bar} from "react-chartjs-2"; 
import {Chart as ChartJS, CategoryScale,LinearScale,BarElement,Title,Tooltip,Legend} from "chart.js"

import "./BarChart.css"
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
)
function BarChart(){
    const options={
        responsiveness:true,
        maintainAspectRatio:false,

        plugins:{
            legend:{
                display:false,
            }
        }
    }
    const data={
        labels:[
            "Chocolate Cake",
            "Vanilla Cake",
            "Red Velvet",
            "Strawberry Cake",
            "Fruit Cake",
            "Coconut Cake"
        ],
        datasets:[
            {
            label:"Our Cakes Performance Between January - June 2026",
            data:[120000,204000,91000,98000,9000,5000],
            backgroundColor:"purple",
            }
        ]
    }
    return(
        <section>
            <Bar data={data} options={options}/>
        </section>
    )
}

export default BarChart