import one from "../src/assets/images/sale-image.jpg";
function Saleimage(){
    return(
        <div className="sale-image">
        <img src={one} alt="Sale banner"/>
        <div className="sale-image__offer">
            <h1>Get up to 75% off</h1>
            <p>New Udemy courses are added every month</p>
        </div>
    </div>
    )
}
export default Saleimage;