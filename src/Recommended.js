import img1 from "../src/assets/images/c1.jpg";
import img2 from "../src/assets/images/c2.jpg";
import img3 from "../src/assets/images/c3.jpg";
import img4 from "../src/assets/images/c4.jpg";
import img5 from "../src/assets/images/c5.jpg";
import img6 from "../src/assets/images/c6.jpg";
import img7 from "../src/assets/images/c7.jpg";
import img8 from "../src/assets/images/c8.jpg";


function Recommended() {
    return (
        <div className="recommended">
            <h1 className="recommended__title">Recommended for you</h1>
            <p>Pick the best course for you</p>
            <div className="recommended__container">
                <div className="course-card">
                    <img src={img1} alt="" />
                    <p>2025 Python Data visualization masterclass</p>
                    <p>Col Steele</p>
                    <p>4.9⭐⭐⭐⭐</p>
                    <p>550 <del>3999</del></p>
                </div>
                <div className="course-card">
                    <img src={img2} alt="" />
                    <p>2025 UI/UX Design bootcamp</p>
                    <p>Col Steele</p>
                    <p>3.3⭐⭐⭐</p>
                    <p>449 <del>1999</del>
                    </p>
                </div>
                <div className="course-card">
                    <img src={img3} alt="" />
                    <p>2025 Cyber Security Bootcamp</p>
                    <p>Col Steele</p>
                    <p>4.9⭐⭐⭐⭐</p>
                    <p>600 <del>2500</del></p>
                </div>
                <div className="course-card">
                    <img src={img4} alt="" />
                    <p>2025 Python Data visualization masterclass</p>
                    <p>Col Steele</p>
                    <p>3.9⭐⭐⭐</p>
                    <p>449 <del>3999</del></p>
                </div>

            </div>

            <div className="recommended__container">
                <div className="course-card">
                    <img src={img5} alt="" />
                    <p>2025 JavaScript masterclass</p>
                    <p>Col Steele</p>
                    <p>4.9⭐⭐⭐⭐</p>
                    <p>550 <del>3999</del></p>
                </div>
                <div className="course-card">
                    <img src={img6} alt="" />
                    <p>2025 Devops bootcamp</p>
                    <p>Col Steele</p>
                    <p>3.3⭐⭐⭐</p>
                    <p>399 <del>1999</del>
                    </p>
                </div>
                <div className="course-card">
                    <img src={img7} alt="" />
                    <p>2025 Cloud Computing Bootcamp</p>
                    <p>Col Steele</p>
                    <p>4.9⭐⭐⭐⭐</p>
                    <p>550 <del>2500</del></p>
                </div>
                <div className="course-card">
                    <img src={img8} alt="" />
                    <p>2025 Machine Learning masterclass</p>
                    <p>Col Steele</p>
                    <p>3.9⭐⭐⭐</p>
                    <p>452 <del>3999</del></p>
                </div>



            </div>

            
        </div>
    )
}
export default Recommended;