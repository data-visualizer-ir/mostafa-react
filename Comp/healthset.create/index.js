import { Component } from "react";
import HealthAccountPayable from "./HealthAccountPayable";
import HealthAccountReceivable from "./HealthAccountReceivable";



// 
export default class DashboardView extends Component{
    constructor(props){
        super(props);
        this.state = {
            dash: "overview"
        }
    }

    // 
    componentDidMount(){
        let urlParams = new URLSearchParams(window.location.search);
        let dash = urlParams.get('dash');
        this.setState({dash})
    }



    // 
    render(){

        //  
        var {dash} = this.state

        // 
        switch (dash) { 

            case "ap": return <HealthAccountPayable {...this.props} />
            default: return <HealthAccountReceivable {...this.props} />
        }

        
    }
}