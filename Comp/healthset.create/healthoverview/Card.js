import { Component } from "react";





export default class Card extends Component{
    constructor(props){
        super(props)
    }


    render(){

        var {title, data} = this.props


        //
        return(
            
            <div className="">



            {/* card title */}
            <div className="h6 text-center px-2 py-1 mb-0" style={{ color: "#064684"}}>
                {title}
            </div>

            {/* -------------------------- */}
            {/* 1. Row (2 Boxes)     */}
            {/* -------------------------- */}
            <div className="d-flex">
                
                {/* box 1 */}
                {/* ------------------------------------ */}
                <div className="white d-flex align-items-center text-center mt-2 mb-2 ml-2 p-2  " style={{width: 200}}> 
                    <div className="p-2">
                        <img src={data[0]['img']} width="50px" style={{opacity: .5}}  />
                    </div> 
                    <div className="flex-1 font-weight-bold ">
                        <div className="grey-text" style={{fontSize: 14}}>
                            {data[0]['name']} 
                        </div>
                        <div className="" style={{fontSize: 20}}>
                            {data[0]['value']}
                        </div>
                    </div>
                </div>

                {/* box 2 */}
                {/* ------------------------------------ */}
                <div className="white d-flex align-items-center text-center mt-2 mb-2 ml-2 p-2  " style={{width: 200, height:90}}> 
                    <div className="p-2">
                        <img src={data[1]['img']} width="50px" style={{opacity: .5}}  />
                    </div> 
                    <div className="flex-1 font-weight-bold ">
                        <div className="grey-text" style={{fontSize: 14}}>
                            {data[1]['name']} 
                        </div>
                        <div className="" style={{fontSize: 20}}>
                            {data[1]['value']} 
                        </div>
                    </div>
                </div>



            </div>


            {/* -------------------------- */}
            {/* 2. Row (Boxes 3, 4)     */}
            {/* -------------------------- */}
            <div className="d-flex">
                
                {/* box 3 */}
                {/* ------------------------------------ */}
                <div className="white d-flex align-items-center text-center  mb-2 ml-2 p-2  " style={{width: 200}} > 
                    <div className="p-2">
                        <img src={data[2]['img']} width="50px" style={{opacity: .5}}  />
                    </div> 
                    <div className="flex-1 font-weight-bold ">
                        <div className="grey-text" style={{fontSize: 14}}>
                            {data[2]['name']}
                        </div>
                        <div className="" style={{fontSize: 20}}>
                            {data[2]['value']}
                        </div>
                    </div>
                </div>
                {/* box 4 */}
                {/* ------------------------------------ */}
                <div className="white d-flex align-items-center text-center  mb-2 ml-2 p-2  " style={{width: 200, height:90}} > 
                    <div className="p-2">
                        <img src={data[3]['img']} width="50px" style={{opacity: .5}}  />
                    </div> 
                    <div className="flex-1 font-weight-bold ">
                        <div className="grey-text" style={{fontSize: 14}}>
                            {data[3]['name']}
                        </div>
                        <div className="" style={{fontSize: 20}}>
                            {data[3]['value']}
                        </div>
                    </div>
                </div>



            </div>

        </div>
        )
    }
}