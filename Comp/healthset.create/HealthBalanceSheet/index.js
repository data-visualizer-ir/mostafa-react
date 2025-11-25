import { Component } from "react"
import Head from "next/head"


import defaultdata from "./defaultdata";
import VerticalNavigationFree from "../VerticalNavigationFree";
import LeftSide from "./LeftSide";
import RightSide from "./RightSide";
import BackwardBTN from "../BackwardBTN";



// 
export default class HealthBalanceSheet extends Component{
    constructor(props){
        super(props) 
        this.state = {
            // converted: argumentsTemplate,
            filteredMonth: null,

            // ...cardsdata
        }
        // this.initDashboard = this.initDashboard.bind(this)
    }


    //
    componentDidMount() { 

        // this.initDashboard()
    }
        

    //
    componentDidUpdate() {
        var div = document.querySelector("#dashboard-div")
        var visibility = div.style.visibility
        if(visibility !== "visible") {
            div.style.visibility = "visible"
            // this.initDashboard()
        }
    }


    //
  


    // 
    render() {
        
        // 
        var { filled_months, content, primary, year, years, filteredMonth} = this.props
        
        
        //
        var role = location.pathname.split("/")[2]
        
        // 
        return (
            <div  style={{ fontFamily: "Roboto, sans-serif"}} >

                {/*  */}
                <Head>
                    <meta name="viewport" content="width=1.6device-width, initial-scale=1.6" />
                </Head>



                {/* table */}
                <div id="dashboard-div" className="container pb-5" style={{width: "100%", overflow: "auto"}}>

                    {/*  */}
                    <div className="mt-3 p-3 white lighten-1 d-flex justify-content-between align-items-center">
                        
                        <div className="d-inline">
                            <h3 className="h2 grey-text">
                                Financial Health - Balance Sheet
                            </h3>
                            <BackwardBTN />
                        </div> 

                        {/* filter  */}
                        <div className="d-none">
                            
                            {/* year */} 
                            <div >
                                <div className="font-weight-bold">
                                    Year
                                </div>
                                <select className="browser-default" onChange={ev => {
                                    $("#selected-month").val("")
                                    this.props.filterYear(ev.target.value)
                                }} >
                                    <option value="{year}">  kkkkk </option>
                                </select>
                            </div>

                            
                            {/* month */}
                            <div className=" font-small ml-3">
                                <div className="font-weight-bold">
                                    Month
                                </div>
                                <select id="selected-month" className="browser-default" onChange={ev => this.props.filterMonth(ev.target.value)} >
                                    {filled_months.map(m => (<option value={m}>  {m} </option>)) }
                                    <option value={'total'}>  Total </option>
                                </select>
                            </div>

                            
                        </div>
                    </div>


                    {/*  */}
                    <VerticalNavigationFree />


                    {/*  */}
                    <div className="position-relative d-flex  flex-wrap mt-2" style={{paddingLeft: 15}} id="is-top-btns">

                        {/*  */}
                        <LeftSide />

                        {/*  */}
                        <RightSide />

                    </div>
  
                </div>
            </div>
        )
    }
}






