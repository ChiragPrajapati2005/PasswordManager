import Navbar from "./components/Navbar"
import Manager from "./components/Manager"
import Footer from "./components/Footer"

function App() {
  
  return (
    <>
      <Navbar />
      {/* <div className="absolute inset-0 -z-10 h-full w-full bg-green-200 [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"> */}
      <Manager />
      {/* </div> */}
      <Footer />
    </>
  )
}

export default App
