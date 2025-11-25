import { Html, Head, Main, NextScript } from 'next/document'


// 
export default function Document() {
  return (
    <Html>
      <Head>
        


        <meta httpEquiv="X-UA-Compatible" content="ie=edge"/>
        
        {/* pwa */}

        <link rel="icon" href="/favicon.png" />




          {/* <!-- quill.js rich text editor --> */}
          <link href="https://cdn.quilljs.com/1.3.6/quill.snow.css" rel="stylesheet" />

          {/* <!-- country flags --> */}
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/lipis/flag-icons@6.6.6/css/flag-icons.min.css"/>
          {/* <!-- Font Awesome --> */}
          <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.8.2/css/all.css" /> 
          {/* <!-- Bootstrap core CSS --> */}
          <link rel="stylesheet" href="/Authorized/index/css/bootstrap.min.css" />
          {/* <!-- Material Design Bootstrap --> */}
          <link rel="stylesheet" href="/Authorized/index/css/mdb.min.css" />

          {/* <!-- farsi font --> */}
          <link rel="stylesheet" href="/index/css/style.css" />
          <link rel="stylesheet" href="/Public/Home/style.css" /> 
          <link rel="stylesheet" href="/Public/Single/style.css" /> 

          {/*  */}
           
        {/* gtag */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17078708301"></script>

        <script type="text/javascript" src="/Public/Home/gtag.js"></script>


      </Head>
      <body>
        
        {/* gtag */}
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MDH366VC" height="0" width="0" style={{display:"none",visibility:"hidden"}}></iframe></noscript>
        
        <Main />
        
        
        <NextScript />

          {/* <!-- JQuery --> */}
          <script src="/Authorized/index/js/jquery-3.4.1.min.js"></script>
          {/* <!-- Bootstrap tooltips --> */}
          <script type="text/javascript" src="/Authorized/index/js/popper.min.js"></script>
          {/* <!-- Bootstrap core JavaScript --> */}
          <script type="text/javascript" src="/Authorized/index/js/bootstrap.js"></script>
          {/* <!-- MDB core JavaScript --> */}
          <script type="text/javascript" src="/Authorized/index/js/mdb.min.js"></script>

          <script type="text/javascript" src="/Public/Home/script.js"></script>


          <script src="https://html2canvas.hertzen.com/dist/html2canvas.min.js"></script>

      </body>
    </Html>
  )
}