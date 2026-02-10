function Navbar(){
    return(
         <div className="navbar">
        <div className="navbar__s1">
            <h1 className="navbar__s1__title">Udemy</h1>

        </div>
        <div className="navbar__s2">
            <i className="fa-solid fa-magnifying-glass" style={{color: "#0a0a0b;"}}></i>
            <input type="text" placeholder="Search for anything here Tech,art,business..."/>
        </div>
        <div className="navbar__s3">
            <p>Courses</p>
            <div className="my-learning">
            <p>My learning</p>
            <div className="my-learning__popup">
                <p>You did not Subscribed to any courses</p>

            </div>
            </div>
            
            <i className="fa-solid fa-cart-shopping" style={{color: "#080808;"}}></i>
            <i className="fa-solid fa-bell" style={{color: "#000000;"}}></i>
            <i className="fa-solid fa-user" style={{color: "#000000;"}}></i>

        </div>
    </div>
    )
}
export default Navbar;