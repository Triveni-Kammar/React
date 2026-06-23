import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Homeclass from "./ClassComponents/Homeclass";
import Aboutclass from "./ClassComponents/Aboutclass";
import Greeting from "./Greeting";


function App(){
  let name = "Triveni";
  let age = 23;
  return(
    <>
    <marquee><h1>Hello Everyone!</h1></marquee>
    <h3>Welcome to react!!!</h3>
   <Home />
   <About />
   <Contact />
   <Homeclass />
   <Aboutclass />
   <Greeting fn={name} age={age} favcolor="Crimson"/>
    </>
  )
}
export default App;