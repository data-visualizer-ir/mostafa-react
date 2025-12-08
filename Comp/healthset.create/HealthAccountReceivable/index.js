import { Component } from "react"
import Head from "next/head"

import argumentsTemplate from "./argumentsTemplate";
import VerticalNavigationFree from "../VerticalNavigationFree";
import LeftSide from "./LeftSide";
import RightSide from "./RightSide";
import BackwardBTN from "../BackwardBTN";



// 
export default class HealthAccountReceivable extends Component{
    constructor(props){
        super(props) 
        this.state = {
            converted: argumentsTemplate
        } 
    }


    // 
    render() {
        
        var {converted} = this.state 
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
                                Financial Health - Account Receivable
                            </h3>
                            
                            <BackwardBTN />
                            
                        </div> 

                        {/* filter  */}
                        <div className="d-none"> </div>

                    </div>


                    {/*  */}
                    <VerticalNavigationFree />


                    {/*  */}
                    <div className="position-relative d-flex  flex-wrap mt-2" style={{paddingLeft: 15}} id="is-top-btns">

                        {/*  */}
                        <LeftSide data={converted['leftside']} />

                        {/*  */}
                        <RightSide data={converted['rightside']} />

                    </div>
  
                </div>
            </div>
        )
    }
}






