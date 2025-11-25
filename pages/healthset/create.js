import React, { Component } from "react"
  

import DashboardView from "Comp/pages3-health/panel.admin.healthset.create"


// any time you make change here you should change for user the same changes, too.
// panel/user/trafficlight/index.js


// 
class SingleDashboard extends Component {
    constructor(props){
        super(props)
        
        this.state = { 
            isLoading: true, 

            //
            filled_months: [], 
            content: null,
            primary: null,
            years: [],
            year: null,
            
            // prev year
            isPrevYearExist: false,
            content_prev: null, 
            primary_prev: null,
            filled_months_prev: [],

            view: "dashboard", 
            filteredMonth: "total", 

            //  
            popupPage: null 
        }
        this.fetch = this.fetch.bind(this)
    }
 

 
    // 
    componentDidMount() { 
        // this.fetch()
        this.setState({isLoading: false})
    } 


    //
    fetch(year) {

        var data = {}
        var api = "/api/effectivefinancial/effectivefinancial-findone"
 
        if (year) data = {year};
         

        // 
        let url = new URL(window.location.href)
        data['id'] = url.searchParams.get('id')

        //
        // service.post({api, data, headers: true}).then(res => {
        //     if(res['data']['message']) {
        //         return this.setState({updated: res['data']['message']});
        //     }
 
        //     // 
        //     var {filled_months, content, primary, year, years, 
        //         isPrevYearExist, content_prev, primary_prev, filled_months_prev} = res.data  
 
        //     //
        //     this.setState({isLoading: false, 
        //         filled_months, content, primary, years, year, filteredMonth: filled_months[0],
        //         isPrevYearExist, content_prev, primary_prev, filled_months_prev
        //     })

        // })

    }



    // 
    render() {
        
        //
        const { isLoading, content, primary, 
            filled_months, filteredMonth, view, year, years,
            isPrevYearExist, content_prev, primary_prev, filled_months_prev} = this.state; 
 
        
        //
        var ff = "IRANSans", dir = "ltr"
        if(isLoading) return <div> <h1> Loading ... </h1>  </div>

 
        // 
        return (
            <>
            <div className="dashboard-mother" 
            style={{direction: dir, textAlign: "left", fontFamily: ff, fontSize: 12}} > 


 
                {/* dash header and dash view */}
                {
                    view == "dashboard" ?    
                    <DashboardView 
                    years={years}
                    year={year}
                    primary={primary}
                    content={content} 
                    filled_months={filled_months}
                    filteredMonth={filteredMonth} 

                    // prev year
                    isPrevYearExist={isPrevYearExist} 
                    content_prev={content_prev}
                    primary_prev={primary_prev}
                    filled_months_prev={filled_months_prev}

                    //
                    filterYear={newyear => { 
                        var div = document.querySelector("#dashboard-div")
                        if (div) div.style.visibility = "hidden"
                        this.fetch(newyear)
                    }}

                    filterMonth={month => { 

                        // to make componentDidUpdate in DashboardView/index.js
                        document.querySelector("#dashboard-div").style.visibility = "hidden"
                        
                        // var indx = filled_months.findIndex(d => d == month) 
                        this.setState({filteredMonth: month}) 

                    }} 

 
                    /> 
                    : null 
                }
                

            </div>
            </>

        )       
    }
} 


// 1. Name
export default function Name() { 
    return <SingleDashboard />
}
   
   
// 3. getStaticProps 
export async function getServerSideProps() {
    return {props: {}}
}