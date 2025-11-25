import { Component } from "react";





export default class RightSide extends Component{


    render(){


        return(
            <div className="" style={{width: 400}}>

                {/* btns */}
                <div className="d-flex">
                    <div className="single">
                        Year to Date
                    </div>
                    <div className="single">
                        Current Month
                    </div>
                    <div className="single">
                        Full Year
                    </div>
                </div>

                {/*  */}
                <div className="h5 font-weight-bold mb-0" style={{color: "darkblue"}}>
                    Actual & Forecast Analysis
                </div>
                <span className="font-weight-normal font-small grey-text">
                    Actual + Forecast and Budget
                </span>

                <div className="white p-2 pb-4">
                    <div className="position-relative">

                    
                        <div className="d-flex border-bottom font-weight-bold dark-grey-text">
                            <div className="text-center" style={{width: 160}}>
                                Particulars
                            </div>
                            <div className="text-center " style={{width: 75}}>
                                AC + FC
                            </div>
                            <div className="text-center" style={{width: 75}}>
                                Bud
                            </div>
                            <div className="text-center" style={{width: 75}}>
                                vs Bud
                            </div>
                        </div>

                        {/*  */}
                        <div className="d-flex "> 
                            <div className="" style={{width: 160}}>
                                Revenue
                            </div>
                            <div className="text-center " style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex pt-3 "> 
                            <div className="pl-3 " style={{width: 160}}>
                                Direct Costs
                            </div>
                            <div className="text-center grey-text" style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey-text" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex pt-3 "> 
                            <div className="font-weight-bold " style={{width: 160}}>
                                Gross Profit
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex pt-3 "> 
                            <div style={{width: 160, paddingLeft: 15, fontSize: 10}}>
                                Selling and Distribution Costs
                            </div>
                            <div className="text-center grey-text" style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey-text" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center " style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex"> 
                            <div style={{width: 160, paddingLeft: 15, fontSize: 10}}>
                                General and Admin Costs
                            </div>
                            <div className="text-center grey-text " style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey-text" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex pt-3"> 
                            <div style={{width: 160}}>
                                Total Operating costs
                            </div>
                            <div className="text-center " style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex pt-3"> 
                            <div className="font-weight-bold" style={{width: 160}}>
                                Operating Income
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex pt-3 "> 
                            <div style={{width: 160, paddingLeft: 15, fontSize: 10}}>
                            Finance cost
                            </div>
                            <div className="text-center grey-text" style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey-text" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center " style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex"> 
                            <div style={{width: 160, paddingLeft: 15, fontSize: 10}}>
                            Other Income/(expenses)
                            </div>
                            <div className="text-center grey-text " style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey-text" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex pt-3"> 
                            <div className="font-weight-bold" style={{width: 160}}>
                            Profit before Tax
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex pt-3"> 
                            <div style={{width: 160, paddingLeft: 15}}>
                            Tax
                            </div>
                            <div className="text-center grey-text" style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey-text" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex pt-3"> 
                            <div className="font-weight-bold" style={{width: 160}}>
                            Net Profit
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                        <div className="d-flex pt-3"> 
                            <div className="font-weight-bold" style={{width: 160}}>
                            EBITDA
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                50,487,654
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                44,521,326
                            </div>
                            <div className="text-center grey lighten-2" style={{width: 75}}>
                                6,584,632
                            </div>
                        </div>
                          

                          {/*  */}
                          <div className="position-absolute" style={{backgroundColor: "#aaa", width: 1, height: 400, left: 159, top: 20}}></div>
                    
                    </div>
                </div>


            </div>
        )
    }
}