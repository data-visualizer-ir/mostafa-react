import { Component } from "react";
import HealthAR from "Visuals/HealthAR";

// 
export default class LeftSide extends Component{
    constructor(props){
        super(props)
    }

    // 
    componentDidMount(){

        var {data} = this.props
 
        HealthAR({
            element: "#account-receivable",
            data: data['chart'],
            thewidth: 350,
            theheight: 200
        })
 
 
    }


    // 
    render() {

        // 
        var {data} = this.props 
        var summary = data['summary']

        // 
        return(
        <div className=" mr-3" >
            {/*  */}
            <div className="white p-2 " style={{width: 350}}>
                <div className="h5 font-weight-bold mb-0" style={{color: "darkblue"}}>
                    🧠 Executive Summary
                </div>
                {
                    summary.map((item, i) => (
                        <div>
                            <div className="font-weight-bold mt-3">
                                {item['title']}
                            </div>
                            <div>
                                {item['para']}
                            </div>
                        </div>
                    ))
                }
            </div>
            {/* chart */}
            <div className="white pt-3 pb-2 mt-3">

                <div className="font-weight-bold h6  pl-2" style={{color: "darkblue"}}>
                    Estimated Cash Inflow [Invoice Due Date]
                </div>

                <div id="account-receivable"></div>
 

            </div>

        </div>
        )
    }
}