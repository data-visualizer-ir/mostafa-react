import 'Comp/css/fonts.css';
import 'Comp/css/panel.profile.css';
import 'Comp/css/panel.css';
import 'Comp/css/global.css'; 
import 'Comp/css/quill.snow.css'; 
import 'Comp/css/sidenav.css'; 
import 'Comp/css/excel.css';
// import Head from 'next/head';
// Recommend: .scss can compile all in one css 


//
export default function MyApp({ Component, pageProps }) {
  return ( 
  <>
  {/* <Head>

    <meta name='viewport' content='width=device-width,initial-scale=1.0' />
  </Head> */}
  
  <Component {...pageProps} />
</>)
}
 