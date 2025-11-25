import { Component } from "react";
import HealthOverview from "./healthoverview";  
import HealthCashFlow from "./HealthCashFlow";
import HealthBalanceSheet from "./HealthBalanceSheet";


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

            case "cf": return <HealthCashFlow {...this.props} />
            case "bs": return <HealthBalanceSheet {...this.props} />
            default: return <HealthOverview {...this.props} />
        }

        
    }
}