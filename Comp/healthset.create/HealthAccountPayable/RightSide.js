import HealthARBar1 from "Visuals/HealthARBar1";
import { Component } from "react"; 
import PivotTable from "./PivotTable";

// 
export default class RightSide extends Component{
    constructor(props){
        super(props) 
    }

    //
    componentDidMount(){

        var {data} = this.props
 
        HealthARBar1({
            element: "#bar-chart-1",
            data: data['bar-1'],
            thewidth: 315,
            theheight: 200
        })

        HealthARBar1({
            element: "#bar-chart-2",
            data: data['bar-2'],
            thewidth: 315,
            theheight: 200
        })
 
        
    }
 


    // 
    render(){

        var {data} = this.props; 
 
        // 
        return(
            <div className="flex-1" >
 
                {/* boxes */}
                <div className="d-flex justify-content-between ">
                {
                    data['boxes'].map((box, i) => (
                        <div className=" white px-3 py-1">
                            <div className="font-weight-bold grey-text" style={{fontSize: 14}}>
                                {box['title']}
                            </div>
                            <div className="font-weight-normal grey-text" style={{fontSize: 10}}>
                                {box['desc']}
                            </div>
                            <div className="d-flex align-items-center">
                                <div>
                                    <img src={box['img']} width={40} />
                                </div>
                                <div className="h6 grey-text  mb-0 ml-2">
                                    {box['num']}
                                </div>
                            </div>
                        </div>
                    ))
                }
                </div>

                {/* bar charts */}
                <div className="d-flex justify-content-between">

                    {/* bar 1 */}
                    <div className="white p-2 mt-2">
                        <div className="font-weight-bold pl-3" style={{color: "darkblue"}}>
                            Employee by Balance Over Due
                        </div>
                        <div className="font-weight-normal pl-3 mb-2" style={{fontSize: 10}}>
                            35 out of 145 invoices are over due by 151 Days or more 
                        </div>
                        <div id="bar-chart-1"> </div>
                    </div>

                    {/* bar 2 */}
                    <div className="white p-2 mt-2">
                        <div className="font-weight-bold pl-3" style={{color: "darkblue"}}>
                            Ageing Analysis by Balance Over Due
                        </div>
                        <div className="font-weight-normal pl-3 mb-2" style={{fontSize: 10}}>
                            24.16% are Over 151 Days (need more attention) 
                        </div>
                        <div id="bar-chart-2"> </div>
                    </div>
                </div>

                {/* pivot table */}
                <div className="white p-2 mt-2">

                    {/*  */}
                    <PivotTable data={data['pivot']} />

                </div>


            </div>
        )
    }
}