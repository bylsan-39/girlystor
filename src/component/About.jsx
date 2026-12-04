import Img1 from "../assets/1.jpg"
import Img2 from "../assets/2.jpg"
import Img3 from "../assets/3.jpg"
import Img4 from "../assets/4.jpg"
import Img5 from "../assets/5.jpg"
import Img6 from "../assets/6.jpg"
import Img7 from "../assets/7.jpg"
import Img8 from "../assets/8.jpg"
function About() {

    return (
        <div className="pt-[100px] sm:pt-[70px] bg-main/15">
            <h1 data-aos="fade-down" className="font-bold text-4xl p-5 text-center text-main">About US</h1>
            <p data-aos="fade-down" className="text-center pb-[20px]">We Are Here To Bring Back Your Confidence</p>
            <div data-aos="fade-up" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
                <div>
                    <img src={Img1} alt="" />
                </div>
                <div>
                    <img src={Img2} alt="" />
                </div>
                <div>
                    <img src={Img3} alt="" />
                </div>
                <div>
                    <img src={Img4} alt="" />
                </div>
                <div>
                    <img src={Img5} alt="" />
                </div>
                <div>
                    <img src={Img6} alt="" />
                </div>
                <div>
                    <img src={Img7} alt="" />
                </div>
                <div>
                    <img src={Img8} alt="" />
                </div>
            </div>
        </div>
    );
}

export default About
