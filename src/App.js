import Navbar from "./Navbar";
import Categories from "./Categories";
import Saleimage from "./Saleimage";
import Recommended from "./Recommended";
import Topics from "./Topics"
import Footer from "./Footer"

function App(){
  return(
    <div>
    <Navbar></Navbar>
    <Categories></Categories>
    <Saleimage></Saleimage>
    <Recommended></Recommended>
    <Topics></Topics>
    <Footer></Footer>
  </div>  
  )
}
export default App;