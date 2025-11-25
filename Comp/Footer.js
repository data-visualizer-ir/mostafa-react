


export default function Footer ({data}){


    return(
        <footer className="p-0 blue darken-2">
          {/* Copyright  */}
          <div className="footer-copyright py-3 text-center white-text">
            
          © {new Date().getFullYear()}
 

          <a className="ml-3 white-text" href="http://tecs.co.ae" > 
            tecs.co.ae
          </a>
          <i className="fas fa-circle ml-3" style={{fontSize: 10}}></i>

          <a className="ml-3 white-text" href="#" > 
            The Experts Consulting Services  
          </a>
 
          </div>

        </footer>
    )
}