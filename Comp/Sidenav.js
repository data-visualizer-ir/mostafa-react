import React, {Component} from "react";
import $ from "jquery"
import service from "axios-service"

 

// 
export default class Sidenav extends Component {
    constructor(props){
        super(props);
        this.state = {
            displaySidenav: this.props.displaySidenav,
            Gold: this.props.Gold,
            list: [],
            role: 'client',
            email: ""
        }
        this.toggleSideNav = this.toggleSideNav.bind(this)
        this.getSidenav = this.getSidenav.bind(this)
        this.openSubMenu = this.openSubMenu.bind(this)
        this.logout = this.logout.bind(this)
    }
    

    //
    componentDidMount() { 
        this.getSidenav()
    } 


    //
    getSidenav() {


        // get token from browser
        var tokenName = "psyAccessToken"; 
        var token = localStorage.getItem(tokenName);

        var messages = [
            'token is expired!',
            'token is not defined!'
        ]

        // check token 
        if (!token) {

            // this situation happens when token does not exists and user wants to see the profile
            return window.location.href = `/panel`

        } else {

            let origin = location.origin;

            service.getSidenav({ origin}).then(res => {
                if (messages.includes(res.data.message)) {
                    // if token is expired, remove token from localStorage and redirect to /panel login  
                    localStorage.removeItem(tokenName)
                    window.location.href = `/panel`
                }  else {
                  
                  this.setState({list: [1], role: res.data['role'], email: res.data['email']})
                }
            }).catch(err => console.log("err in sidenav axios"));
        }
    }

    //
    toggleSideNav(){
      var cur = document.querySelector(".side-nav").style.transform
      if (cur == "translateX(-100%)") {
        document.querySelector(".side-nav").style.transform = "translateX(0%)"
        this.setState({displaySidenav: false})
      } else {
        document.querySelector(".side-nav").style.transform = "translateX(-100%)"
        this.setState({displaySidenav: true})
      }
    }

    //
    openSubMenu(ev){
      let btn = ev.currentTarget;
      $(".sidenav-sub-div").hide(300);
      $(btn).next().toggle(300)
    }


    //
    logout(){  
      localStorage.removeItem("psyAccessToken")
      return window.location.href = `/panel`
    }


    //
    render() {

        //
        var {list, role, email} = this.state
        var props = this.props
        var {Gold, displaySidenav} = this.state
        var isRTL = false
 
        if(list.length == 0) return <div>Loading ...</div>
        var active_route = location.pathname 
        
        // 
        var cat, item;
 
        switch (active_route) {

          // Article
          case "/panel/admin/article": cat=4; item=9; break; 
          case "/panel/admin/article/create": cat=4; item=10; break; 
          case "/panel/admin/article/createfolder": cat=4; item=11; break;
          
          // Storage
          case "/panel/admin/storage": cat=5; item=12; break; 
          case "/panel/admin/storage/upload": cat=5; item=13; break; 
          case "/panel/admin/storage/images": cat=5; item=14; break;
          case "/panel/admin/storage/pdf": cat=5; item=15; break;
          
          // Staff 
          case "/panel/admin/staff": cat=3; item=7; break; 
          case "/panel/admin/staffemails": cat=3; item=8; break; 
          case "/panel/admin/staffcompose": cat=3; item=9; break; 

          // Clients
          case "/panel/admin/users": cat=2; item=2; break; 
          case "/panel/admin/messages": cat=2; item=6; break; 

          // Main
          case "/panel/welcome": cat = 1; item = 1; break; 
          case "/panel/admin/dataset": cat=1; item=3; break;
          case "/panel/admin/dashboard": cat=1; item=4; break; 
          // case "/panel/admin/trafficdata": cat=1; item=17; break; 
          case "/panel/admin/trafficlights": cat=1; item=16; break; 
          case "/panel/admin/effectivefinancial": cat=1; item=18; break; 
          case "/panel/admin/healthset": cat=1; item=19; break; 
          case "/panel/profile": cat = 1; item = 5; break; 
          
          // (only visible for Client role) 
          case "/panel/user/dataset": cat=1; item=3; break;
          case "/panel/user/dashboard": cat=1; item=4; break; 
          case "/panel/user/healthset": cat=1; item=20; break; 
        }

        

        //
        return(
            <div className="d-flex " style={{flexDirection: isRTL ? "row-reverse" : "row"}} >
                
                <div className=""
                style={{
                    visibility: 'hidden',
                    minWidth: 265,
                    background: "rgba(100,100,100,.2)", 
                    padding: 20, 
                    fontSize: 16, 
                    position: "relative",
                    fontFamily: "IRANSans",
                    fontWeight: "bold",
                    display: !displaySidenav ? "block" : "none"
                }}
                > 
                </div>


                {/* show sidenav btn */}
                {
                  !displaySidenav ? null : 
                  <div >
                      <button className="irs" onClick={this.toggleSideNav} >
                          Open 
                      </button>
                  </div>
                }


                {/*  */}
                <div style={{ padding: 20}}>

                  <Gold {...props} role={role} email={email} />

                </div>


        {/* --------------------------------------------------------------------------------------- */}
        {/*             Body >> Sidenav          */}
        {/* --------------------------------------------------------------------------------------- */}
        <div className="side-nav " 
        style={{ background: "#3f51b5", height: "100%",
          transform: 'translateX(0%)', width: '15rem', left:  0, right: 'auto' }} >

            <ul className="custom-scrollbar" style={{overflowY: "auto", height: "100%"}} >
      
              {/* <!-- Logo --> */}
              <li className="logo-sn waves-effect pt-3" style={{overflow: "visible"}}>
                <div className="text-center">
                  <a href="/" className="pl-0">
                      <img width="220px" src="/Authorized/index/img/logo.png" />
                  </a>
                </div>
              </li>

              {/* <!-- The Course  --> */}
              <li >
                <hr/>
                
                
                    <div dir="ltr" className="d-flex justify-content-between px-2">  
                        
                        <div >
                            <button className="irs" onClick={this.toggleSideNav} >
                                Close 
                            </button>
                        </div>
                        <div >
                            <button className="irs" onClick={this.logout} >
                                Logout
                            </button>
                        </div>
                    </div>

                <hr/>
              </li>  

              {/* <!-- Folders and Articles --> */}
              <li >
                <ul className="collapsible collapsible-accordion" > 
 

                {/* Articles */}
                {/* ----------------------------------------------- */}
                {
                  role !== "admin" ? null :
                <li className="" style={{display: "none", direction: "ltr", fontFamily: "IRANSans" }} >

                    {/* folder title */}
                    <a className={`font-small collapsible-header waves-effect 
                    arrow-r font-weight-bold text-left`} 
                      style={{background: cat==4 ? 'rgba(255,255,255,.15)' : null }}
                      onClick={(ev) => $(ev.currentTarget).next().toggle(300) }  
                    > 

                      <i className={`fas fa-folder mr-1`} ></i> 
                      Blog 
                      
                      <i className="fas fa-angle-down rotate-icon" 
                      style={{fontSize: '1em', left: 'auto', right: '0',
                        marginLeft: "auto", marginRight: "1.25em" }} >
                      </i>

                    </a>

                    
                    {/* article titles */}
                    <div className="the-collapsible-body" style={{display: cat==4 ? "block" : "none"}}>
                      <ul>
                        

                        {/* Staff */}
                        {/* ----------------------------------------------- */} 
                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            <a href={`/panel/admin/article`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 9 ? "rgba(0,0,0,.15)" : null }} 
                              > 

                              All Articles 
                            
                            </a>

                        </li>   


                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            <a href={`/panel/admin/article/create?formKind=Add&collection=article`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 10 ? "rgba(0,0,0,.15)" : null }} 
                              > 

                              Write Article
                            
                            </a>

                        </li> 
                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            <a href={`/panel/admin/article/createfolder`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 11 ? "rgba(0,0,0,.15)" : null }} 
                              > 

                              Groups of Articles
                            
                            </a>

                        </li> 
  


                      </ul>
                    </div>


                </li>
                }

                {/* Storage */}
                {/* ----------------------------------------------- */}
                {
                  role !== "admin" ? null :
                <li className="" style={{display: "none", direction: "ltr", fontFamily: "IRANSans" }} >

                    {/* folder title */}
                    <a className={`font-small collapsible-header waves-effect 
                    arrow-r font-weight-bold text-left`} 
                      style={{background: cat==5 ? 'rgba(255,255,255,.15)' : null }}
                      onClick={(ev) => $(ev.currentTarget).next().toggle(300) }  
                    > 

                      <i className={`fas fa-folder mr-1`} ></i> 
                      Files Storage 
                      
                      <i className="fas fa-angle-down rotate-icon" 
                      style={{fontSize: '1em', left: 'auto', right: '0',
                        marginLeft: "auto", marginRight: "1.25em" }} >
                      </i>

                    </a>

                    
                    {/* article titles */}
                    <div className="the-collapsible-body" style={{display: cat==5 ? "block" : "none"}}>
                      <ul>
                        

                        {/* Staff */}
                        {/* ----------------------------------------------- */} 
                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            <a href={`/panel/admin/storage/upload`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 13 ? "rgba(0,0,0,.15)" : null }} 
                              > 

                              New Upload 
                            
                            </a>

                        </li>   


                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            <a href={`/panel/admin/storage`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 12 ? "rgba(0,0,0,.15)" : null }} 
                              > 

                              All Files
                            
                            </a>

                        </li> 
                        <li className="d-none" style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >
                            <a href={`/panel/admin/storage/images`} className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, background: item == 14 ? "rgba(0,0,0,.15)" : null }} > 
                              Images
                            </a>
                        </li> 
                        <li className="d-none" style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >
                            <a href={`/panel/admin/storage/pdf`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, background: item == 15 ? "rgba(0,0,0,.15)" : null }} > 
                              PDF 
                            </a>
                        </li> 


                      </ul>
                    </div>


                </li>
                }


                {/* staff and children */}
                {/* ----------------------------------------------- */}
                {
                  role == "client" ? null :
                <li style={{display: "none", direction: "ltr", fontFamily: "IRANSans" }} >

                    {/* folder title */}
                    <a className={`font-small collapsible-header waves-effect 
                    arrow-r font-weight-bold text-left`} 
                      style={{background: cat==3 ? 'rgba(255,255,255,.15)' : null }}
                      // active color
                      onClick={(ev) => $(ev.currentTarget).next().toggle(300) }  
                    > 

                      <i className={`fas fa-folder mr-1`} ></i> 

                      {role == "admin" ? "Staff" : "Emails"}
                      
                      <i className="fas fa-angle-down rotate-icon" 
                      style={{fontSize: '1em', left: 'auto', right: '0',
                        marginLeft: "auto", marginRight: "1.25em" }} >
                      </i>

                    </a>

                    
                    {/* article titles */}
                    <div className="the-collapsible-body" style={{display: cat==3 ? "block" : "none"}}>
                      <ul>
                        

                        {/* Staff */}
                        {/* ----------------------------------------------- */} 
                        {
                          role !== "admin" ? null : 
                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            <a href={`/panel/admin/staff`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 7 ? "rgba(0,0,0,.15)" : null }} 
                              > 

                              Staff List
                            
                            </a>

                        </li>   
                        }

                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            <a href={`/panel/admin/staffemails/${role == "admin" ? "" : email.split("@")[0]}`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 8 ? "rgba(0,0,0,.15)" : null }} 
                              > 

                              Received & Sent
                            
                            </a>

                        </li> 

                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            <a href={`/panel/admin/staffcompose`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 9 ? "rgba(0,0,0,.15)" : null }} 
                              > 

                              Compose Email
                            
                            </a>

                        </li>  


                      </ul>
                    </div>


                </li>
                }


                {/* clients and children */}
                {/* ----------------------------------------------- */}
                {
                  role !== "admin" ? null :
                <li style={{ direction: "ltr", fontFamily: "IRANSans" }} >

                    {/* folder title */}
                    <a className={`font-small collapsible-header waves-effect 
                    arrow-r font-weight-bold text-left`} 
                      style={{background: cat==2 ? 'rgba(255,255,255,.15)' : null }}
                      // active color
                      onClick={(ev) => $(ev.currentTarget).next().toggle(300) }  
                    > 

                      <i className={`fas fa-folder mr-1`} ></i>

                      Clients
                      
                      <i className="fas fa-angle-down rotate-icon" 
                      style={{fontSize: '1em', left: 'auto', right: '0',
                        marginLeft: "auto", marginRight: "1.25em" }} >
                      </i>

                    </a>

                    
                    {/* article titles */}
                    <div className="the-collapsible-body" style={{display: cat==2 ? "block" : "none"}}>
                      <ul>
                        

                        {/* map (2) */}
                        {/* ----------------------------------------------- */}
                        {
                          role !== "admin" ? null :

                          <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                              {/* article title */}
                              <a href={`/panel/admin/users`}
                              className={`waves-effect font-small`} 
                              style={{paddingLeft: 47,  paddingRight: 0, 
                                background: item == 2 ? "rgba(0,0,0,.15)" : null }} > 
                                {/* active color */}

                                Clients List
                              
                              </a>

                          </li>  
                        }

                        {
                          role !== "admin" ? null :

                          <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                              {/* article title */}
                              <a href={`/panel/admin/messages`}
                              className={`waves-effect font-small`} 
                              style={{paddingLeft: 47,  paddingRight: 0, 
                                background: item == 6 ? "rgba(0,0,0,.15)" : null }} > 
                                {/* active color */}

                                Messages
                              
                              </a>

                          </li>  
                        }


                      </ul>
                    </div>


                </li>
                }


                {/* Main and children */}
                {/* ----------------------------------------------- */}
                <li style={{ direction: "ltr", fontFamily: "IRANSans" }} >


                    {/* folder title */}
                    <a className={`font-small collapsible-header waves-effect 
                    arrow-r font-weight-bold text-left`} 
                      style={{background: cat==1 ? 'rgba(255,255,255,.15)' : null }}
                      // active color
                      onClick={(ev) => $(ev.currentTarget).next().toggle(300) }  
                    > 

                      <i className={`fas fa-folder mr-1`} ></i>
                      Main
                      
                      <i className="fas fa-angle-down rotate-icon" 
                      style={{fontSize: '1em', left: 'auto', right: '0',
                        marginLeft: "auto", marginRight: "1.25em" }} >
                      </i>

                    </a>


                    {/* main */}
                    <div className="the-collapsible-body" style={{display: cat==1 ? "block" : "none"}} >
                      <ul>
                        
                        {/* welcome */}
                        {/* ----------------------------------------------- */}
                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            {/* article title */}
                            <a href={`/panel/welcome`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 1 ? "rgba(0,0,0,.15)" : null }} > 
                              {/* active color */}

                              Welcome
                            
                            </a>

                        </li>  


                        {/* datasets */}
                        {/* ----------------------------------------------- */}
                        {
                          role == "staff" ? null :
                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            {/* article title */}
                            <a href={`/panel/${role == "client" ? "user" : "admin"}/dataset`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 3 ? "rgba(0,0,0,.15)" : null }} > 
                              {/* active color */}

                              Datasets
                            
                            </a>

                        </li>  
                        }

                        {/* dashboards */}
                        {/* ----------------------------------------------- */}
                        {
                          role == "staff" ? null :
                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            {/* article title */}
                            <a href={`/panel/${role == "client" ? "user" : "admin"}/dashboard`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 4 ? "rgba(0,0,0,.15)" : null}} > 
                              {/* active color */}

                              Dashboards
                            
                            </a>

                        </li>  
                        }



                        {/* trafficlights */}
                        {/* ----------------------------------------------- */}
                        {
                          role == "staff" ? null :
                        <li  style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            {/* article title */}
                            <a href={`/panel/${role == "client" ? "user" : "admin"}/trafficlights`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 16 ? "rgba(0,0,0,.15)" : null}} > 
                              {/* active color */}

                              Traffic Lights
                            
                            </a>

                        </li>  
                        }

                        {/* trafficlights */}
                        {/* ----------------------------------------------- */}
                        {
                          role == "staff" ? null :
                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            {/* article title */}
                            <a href={`/panel/${role == "client" ? "user" : "admin"}/effectivefinancial`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 18 ? "rgba(0,0,0,.15)" : null}} > 
                              {/* active color */}

                              Effective Financial
                            
                            </a>

                        </li>  
                        }


                        {/* trafficlights */}
                        {/* ----------------------------------------------- */}
                        {
                          role == "staff" ? null :
                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            {/* article title */}
                            <a href={`/panel/${role == "client" ? "user" : "admin"}/healthset`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: (item == 19) || (item==20) ? "rgba(0,0,0,.15)" : null}} > 
                              {/* active color */}

                              Health Dashboard
                            
                            </a>

                        </li>  
                        }

                        {/* map (2) */}
                        {/* ----------------------------------------------- */}
                        <li style={{ direction: "ltr", fontFamily: "IRANSans", textAlign: 'left' }} >

                            {/* article title */}
                            <a href={`/panel/profile`}
                            className={`waves-effect font-small`} 
                            style={{paddingLeft: 47,  paddingRight: 0, 
                              background: item == 5 ? "rgba(0,0,0,.15)" : null}} > 
                              {/* active color */}

                              Settings
                            
                            </a>

                        </li>  


                      </ul>
                    </div>


                  </li>  
 

                </ul>
              </li>
              {/* <!-- Side navigation links --> */}
      
            </ul>
            
            <div className="sidenav-bg mask-strong"></div>

        </div>



            </div>
            
        )
    }

}