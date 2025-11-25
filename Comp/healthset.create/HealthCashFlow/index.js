import { Component } from "react"
import Head from "next/head"

 
import VerticalNavigationFree from "../VerticalNavigationFree";
import LeftSide from "./LeftSide";
import RightSide from "./RightSide";
import BackwardBTN from "../BackwardBTN";



// 
export default class HealthCashFlow extends Component{
    constructor(props){
        super(props) 
        this.state = {
            // converted: argumentsTemplate,
            filteredMonth: null,
        } 
    }
 

    // 
    render() {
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
                                Financial Health - Cash Flow
                            </h3>
                            <BackwardBTN />
                        </div> 


                    </div>


                    {/*  */}
                    <VerticalNavigationFree />


                    {/*  */}
                    <div className="position-relative d-flex  flex-wrap mt-2" style={{paddingLeft: 15}} id="is-top-btns">

                        {/*  */}
                        <LeftSide />

                        {/*  */}
                        {/* <RightSide /> */}

                    </div>
  
                </div>
            </div>
        )
    }
}






