import Header from "./components/Header"
import Hero from "./components/Hero"

function App() {

  return (
    <>
      <main>
        {/* Gradient image */}
        <img className="absolute top-0 right-0 opacity-60 -z-1" src="/gradient.png" alt="Gradient-img" />

        {/* Blur Effect */}
        <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#8ccf7e]  -z-10">

        </div>

        <Header/>
        <Hero/>
      </main>
    </>
  )
}


// Use AOS for more animation and being to be special --> go to website AOS and learn and apply where u want


export default App
