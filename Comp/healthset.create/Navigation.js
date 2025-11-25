import { Component } from "react";



export default class Navigation extends Component{


    render(){


        var role = "user"
        return(
            <>
            
            <p className="h5 grey-text mt-3">
                        Select the page for Details: 
                    </p>

                    <div className="row mt-3 font-weight-bold" style={{fontSize: 13}}>


                        {/* Single Card  */}
                        <div className="col-md-1 ">
                            <a href={"/healthset/create?id=5&dash=overview"}>
                                Health Overview
                            </a>
                        </div>
                        <div className="col-md-1 ">
                            <a href={"/panel/"+role+"/healthset/create?id=5&dash=cto"}>
                                CFO Dashboard
                            </a>
                        </div>
                        <div className="col-md-1 ">
                            <a href={"/healthset/create?id=5&dash=ratio"}>
                                Ratio Analysis
                            </a>
                        </div>
                        <div className="col-md-1">
                            <a href={"/panel/"+role+"/healthset/create?id=5&dash=profit"}>
                                Profitability Analysis
                            </a>
                        </div>
                        <div className="col-md-1">
                            <a href={"/panel/"+role+"/healthset/create?id=5&dash=profitly"}>
                                Profitability (Last Year)
                            </a>
                        </div>
                        <div className="col-md-1">
                            <a href={"/panel/"+role+"/healthset/create?id=5&dash=is"}>
                                Income Statement
                            </a>
                        </div>
                        <div className="col-md-1">
                            <a href={"/healthset/create?id=5&dash=bs"}>
                                Balance Sheet
                            </a>
                        </div>
                        <div className="col-md-1 d-flex align-items-center">
                            <a href={"/healthset/create?id=5&dash=cf"}>
                                Cash Flow
                            </a>
                        </div>
                        <div className="col-md-1">
                            <a href={"/panel/"+role+"/healthset/create?id=5&dash=ar"}>
                                Account Receivable
                            </a>
                        </div>
                        <div className="col-md-1">
                            <a href={"/panel/"+role+"/healthset/create?id=5&dash=ap"}>
                                Account Payable
                            </a>
                        </div>
                        <div className="col-md-1 ">
                            <a href={"/panel/"+role+"/healthset/create?id=5&dash=liquid"}>
                                Monthly Liquidity
                            </a>
                        </div>
                         

                        
                    </div>
            </>
        )
    }
}