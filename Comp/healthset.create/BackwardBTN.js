import { Component } from "react";





export default class BackwardBTN extends Component{


    render(){

        var role = location.pathname.split("/")[2]

        return(
            
            <div style={{userSelect: "none", cursor: "pointer"}}
            onClick={() => {
                location.href = `/healthset/create?id=1`
            }} >
        
                <i className="fas fa-arrow-left mr-2"></i>
                <span > Backward </span>
            </div>
        )
    }
}