import Head from "next/head";
import React from "react"; 
import ErrorPage from 'next/error' 


// 
var heightp = "50vh"


// ---------------------------------------------------
//            Home 
// ---------------------------------------------------   
export default function Home ({data}) {
    
 

    //
    return (
      <div className="blue darken-4" style={{height: "100vh"}}>

       
  
        {/* --------------------------------------------------------------------------------------- */}
        {/*             Body >> main          */}
        {/* --------------------------------------------------------------------------------------- */}
         

         <div className="white-text p-5"> 
            <h1 >
                This is Home Page
            </h1>
            <div>
              Go to the {' '} 
              <a href="/healthset/create?id=4">
                Ratio Dashboard!
              </a>
            </div>
         </div>
 


        {/* scripts */}

        {/* <!-- JQuery --> */}
        <script src="/Authorized/index/js/jquery-3.4.1.min.js"></script>
        {/* <!-- Bootstrap tooltips --> */}
        <script type="text/javascript" src="/Authorized/index/js/popper.min.js"></script>
        {/* <!-- Bootstrap core JavaScript --> */}
        <script type="text/javascript" src="/Authorized/index/js/bootstrap.js"></script>
        {/* <!-- MDB core JavaScript --> */}
        <script type="text/javascript" src="/Authorized/index/js/mdb.min.js"></script>

        <script type="text/javascript" src="/Public/Home/script.js"></script>

        


      </div>
    );
}

  

 


  
   
// 1. `getServerSideProps` instead of `getStaticProps`
export async function getServerSideProps( ) {
   
  return {props: {}}

}


