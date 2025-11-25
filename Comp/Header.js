



export default function Header({data}){


  //
    return(
        
        <nav className="navbar fixed-top navbar-expand-lg pt-3
        scrolling-navbar double-nav blue darken-3"
        >


          {/* breadcrumb */}
          <div className="breadcrumb-dn "> </div>



          {/* <!-- in case of editing `d-none` should be `d-flex` --> */}
          <div className="d-flex change-mode"> 
            <ul className="nav navbar-nav nav-flex-icons ">


              {/*گزینه های تاپ منو*/}
              {/* -------------------------------------------- */}

              <li  className="nav-item pl-3 pr-2 ">
                <a className="nav-link rtl" href={`/panel`} > 
                  Login
                </a>
              </li>

              <li  className="nav-item pl-3 pr-2 "> 
                      <a href="/contact-us" target="_blank" className="nav-link rtl" >
                        Request a Free Quote
                      </a> 
                    </li>
              {/* <li  className="nav-item pl-2 pr-3 ">
                <a className="nav-link rtl" href={`/blog`} > 
                  Blog
                </a>
              </li> */}

              <li  className=" nav-item pr-3 ">
                <a className="nav-link " href={`/`} > 

                  <div className="font-weight-bold  blue-text">
                    <i className="fas fa-envelope mr-2"></i>
                    {data.csemail}
                  </div> 
                </a>
              </li>
              <li  className=" nav-item pr-3 ">
                <a className="nav-link " href={`/`} > 

                  <div className="font-weight-bold  blue-text">
                    <i className="fas fa-mobile mr-2"></i>
                    {data.csmobile}
                  </div>
                </a>
              </li>




            </ul>
          </div>



          {/* <!-- logo --> */}
          <div className="position-absolute" style={{right: 10}}>
            <div className="d-none d-md-block">
                <img className="home-logo-in-banner-position" onClick={() => location.href="/"} 
                style={{height: 50}} src="/logo.png" alt="automated dashboard" />
            </div>
          </div>
          

          





        </nav>
    )
}