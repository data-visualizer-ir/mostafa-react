import React, { Component } from 'react'

import service from "axios-service"



// 
export default class Topnav extends Component{
    constructor(props){
        super(props)
        this.state = {
            branches: []
        }
        this.getList = this.getList.bind(this)
    }

    //
    componentDidMount(){
      this.getList()

    }


    
    //
    getList() {
        service.post({api : `/api/general/branch`}).then(res => {
            if(res.data['message']) return alert(res.data['message']);
            this.setState({branches: res.data})
        })
      }

    //
    render(){

        var {branches} = this.state

        return (
            <div className="d-flex flex-wrap align-items-center p-2"
            style={{
              width: "100%", height: "15vh",
              background: "white",
              backgroundPosition: "center",
              backgroundSize: "cover"
            }} > 
            
              <div className="ml-4">
                  <a href='/'>
                    <img src="/logo.png" height="60" />
                  </a>
              </div>

              {
                branches.map(branch => (
                  <div className="white px-4 py-2">
                    <a href={`/fa/branch/${branch['slug']}`} >
                      {branch['title']}
                    </a>
                  </div>
                ))
              }

            </div>
        )
    }
}