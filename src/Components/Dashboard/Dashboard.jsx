import LineChart from "../LineChart/LineChart"
import BarChart from "../BarChart/BarChart"
import {FaChartLine,FaDollarSign,FaCalendarCheck,FaShoppingCart,FaCalculator} from "react-icons/fa"
import {FaBell,FaEnvelope,FaUser,FaHome,FaBirthdayCake,FaUsers,FaChartBar,FaBars} from "react-icons/fa"
import {FaGear,FaWarehouse,FaRightFromBracket} from "react-icons/fa6"

import admin from "../../assets/female-admin-removebg.png"
import logo from "../../assets/cakesrus-removebg.png"

import "./Dashboard.css"

function Dashboard(){


function toggleMenu(){
    const sidebar = document.querySelector('.sidebar')
    if(sidebar.style.display=="none"){
        sidebar.style.display="block"
    }
    else{
        sidebar.style.display="none"
    }

}



    return(
        <section className="dashboard">

             <div className="sidebar">
                <div className="logo">
                    <img src={logo} width="100" className="image-logo"/>
                    
                        <p>Experience <span className="sweetness">sweetness</span> to relish forever</p>
                    </div>

                    
                <ul>
                    <div className="active-menu">
                        <FaHome className="icon"/> <p>Dashboard</p>
                    </div>
                    <div>
                        <FaShoppingCart className="icon"/> <p>Orders</p>
                    </div>
                    <div>
                        <FaBirthdayCake className="icon"/> <p>Products</p>
                    </div>
                    <div>
                        <FaWarehouse className="icon"/> <p>Inventory</p>
                    </div>
                    <div>
                        <FaUsers className="icon"/> <p>Customers</p>
                    </div>
                   
                    <div>
                        <FaChartBar className="icon"/> <p>Reports</p>
                    </div>

                    <div>
                        <FaGear className="icon"/>  <p>Settings</p>
                    </div>

                    <div className="logout icon">
                            <FaRightFromBracket className="icon"/> <p>Logout</p>
                    </div>
                </ul>

                
          
               
                
             
                
                

                
            </div>

            <div className="main-area">
                <header>
                    <div className="menu-bars">
                        <FaBars className="icon" onClick={toggleMenu}/>
                    </div>
                    
                    <div className="header-icons">
                        <div className="bell-icon-box">
                                <FaBell className="bell-icon icon"/>
                                <div className="badge">3</div>
                        </div> 
                       <div className="mail-icon-box">
                                <FaEnvelope className="mail-icon icon"/>
                                <div className="badge">5</div>
                        </div> 

                        <div className="user-image">
                            <img src={admin} className="admin-image"/>
                            {/* <FaUser className=" user-icon icon"/> */}
                        </div>

                    </div>
                       

                </header>
              

                <div className="analysis-card-wrapper">
                    
                    <div className="card card1">
                        <div className="card1-icon-box">
                            <FaDollarSign className="analysis-icon" id="dollar-icon"/>
                        </div>
                          
                        <p>Total Sales Revenue</p>
                    </div>

                    <div className="card card2">
                        <div className="card2-icon-box">
                             <FaCalendarCheck className="analysis-icon" id="calendar-icon"/>
                        </div>
                     
                        <p>Monthly Sales</p>
                    </div>

                    <div className="card card3">
                        <div className="card3-icon-box">
                             <FaShoppingCart className="analysis-icon" id="shopping-icon"/>
                        </div>
                       
                        <p>No. of Orders Received</p>
                    </div>

                    <div className="card card4">
                        <div className="card4-icon-box">
                             <FaCalculator className="analysis-icon" id="calculator-icon"/>
                        </div>
                       
                         <p>Average Order Value</p>
                    </div>
                </div>

                    <div className="chart-wrapper">
                        <div className="linechart">
                            <p>Total Sales Revenue Between January and June 2026 in Naira</p>
                        
                            <LineChart className="line"/>
                            
                        </div>
                
                        <div className="barchart">
                            <p>Our Cakes Performance Between January and June 2026</p>
                        <BarChart className="bar"/>
                        </div>
            </div>
           
            </div>

        
            

        </section>
    )
}

export default Dashboard