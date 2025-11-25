import HealthLineDot from "Visuals/HealthLineDot";
import { Component } from "react";






export default class LeftSide extends Component{
    constructor(props){
        super(props)
    }

    // 
    componentDidMount(){


        HealthLineDot({
            element: "#line-dot-chart",
            data: [
                {month: "Jan", value: 160000, value1: 123000},
                {month: "Feb", value: 500000, value1: 780000},
                {month: "Mar", value: 780000, value1: 987020},
                {month: "Apr", value: 987020, value1: 456000},
                {month: "May", value: 456000, value1: 500000},
                {month: "Jun", value: 987000, value1: 987000},
                {month: "Jul", value: 123000, value1: 780000}
            ],
            thewidth: 600,
            theheight: 130
        })
    }


    // 
    render(){


        return(
        <div className=" mr-3" >

            {/* btns */}
            <div className="d-flex">
                <div className="single" >
                    Revenue
                </div>
                <div className="single">
                    Gross Profit
                </div>
                <div className="single">
                    Operating Profit
                </div>
                <div className="single">
                    EBITDA
                </div>
                <div className="single">
                    Net Profit
                </div>
            </div>

            {/*  */}
            <div className="h5 font-weight-bold mb-0" style={{color: "darkblue"}}>
                Net Profit Analysis
            </div>
            <span className="font-weight-normal font-small grey-text">
                Actual till 31-Jul-25 & Forecast from Oct to Dec 2025
            </span>

            {/* card */}
            <div className="d-flex white py-3 px-2 mb-3">

                <div className="pr-3">

                    <div className="d-flex align-items-end mb-3">
                        <img src="/healthdashicons/is13.jpg" width={90} />
                        <div className="font-weight-normal grey-text ml-3" style={{fontSize: 50}}>0.83M</div>
                    </div>

                    <table>
                        <tr>
                            <td className="font-weight-normal grey-text pr-3">Budget</td>
                            <td className="d-flex font-weight-normal ">
                                <div style={{width: 60}}>1.46M</div>
                                <div className="rounded-pill mx-1 mt-1" style={{width: 10, height: 10, background: "green"}}></div>
                                <div className="font-small"> -50.63M | -43.16% </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="font-weight-normal grey-text pr-3">LY YTD</td>
                            <td className="d-flex font-weight-normal">
                                <div style={{width: 60}}>853.45K</div>
                                <div className="rounded-pill mx-1 mt-1" style={{width: 10, height: 10, background: "green"}}></div>
                                <div className="font-small"> -50.63M | -43.16% </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="font-weight-normal grey-text pr-3">Same Month LY</td>
                            <td className="d-flex font-weight-normal">
                                <div style={{width: 60}}>162.46K</div>
                                <div className="rounded-pill mx-1 mt-1" style={{width: 10, height: 10, background: "green"}}></div>
                                <div className="font-small"> -50.63M | -43.16% </div>
                            </td>
                        </tr>
                    </table>

                </div>

                <div className="" style={{maxWidth: 250}}>
                    <div className="mb-2">
                        <div className="font-weight-bold"> Budget: </div> 
                        As of 31-Jul-25, actual revenue stands at 0.83 M. showing a-43.16% shortfall against Budget.
                    </div>
                    <div className="mb-2">
                        <div className="font-weight-bold"> Last Year YTD: </div> 
                        We year-over-year growth is -2.88% indicating marginal decline in topline performance.
                    </div>
                    <div className="">
                        <div className="font-weight-bold"> Same Month LY: </div> 
                        Revenue in Jul-2025 reached 0.19 M. reflecting a 14.60% increase in the same month last year.
                    </div>
                </div>
                
            </div>

            {/* chart */}
            <div className="d-flex justify-content-end font-weight-normal">
                
                <div className="px-2 py-1 mr-2 grey lighten-2" 
                style={{cursor: "pointer"}}>
                    Trend vs Budget
                </div>
                <div className="px-2 py-1 grey lighten-2"
                style={{cursor: "pointer"}}>
                    Trend vs Last Year
                </div>

            </div>

            <div className="white pt-4">

                <div id="line-dot-chart"></div>

                <div className="d-flex justify-content-center pl-4 pt-4">
                    <div className="mt-1 mr-1 rounded-pill" style={{width: 9, height: 9, background: "#000"}}></div>
                    <div className="font-weight-bold  mr-3">Actual</div>
                    <div className="mt-1 mr-1 rounded-pill" style={{ width: 9, height: 9, background: "#aaa"}}></div>
                    <div className="font-weight-bold grey-text">LY SP</div>
                </div>

            </div>

        </div>
        )
    }
}