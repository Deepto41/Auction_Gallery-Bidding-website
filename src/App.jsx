
import './App.css'
import Banner from './Components/Banner/Banner'
import Header from './Components/Header/Header'
import Main from './Components/Main/Main'
import Footer from './Components/Footer/Footer'
import { Suspense, } from 'react'



const fetchData = fetch('/public/data.json')
.then(res=> res.json())







function App() {



  
  return (
    <>
  <Header></Header>
  <Banner></Banner>
  {/* <Suspense fallback={<h3>loading....</h3>}>
  <Main fetchData={fetchData} ></Main>
  </Suspense> */}
  <Footer></Footer>
  
 
    </>
  )
}

export default App
