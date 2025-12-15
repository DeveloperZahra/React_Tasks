import Footer from './Components/Footer/footer'
import Header from './Components/Header/header'

import myImage from './assets/image.1.png'

const App = () => {
  return (
    <>
        <Header/>
      <div>
       
        <h1> Hello To My Page (^_^)</h1>
          

            <img src={myImage} alt="My Image" style={{ width: "300px", borderRadius: "200px" }} />

       
      </div>

       <Footer />
    </>
  )
}

export default App
