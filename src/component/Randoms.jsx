import Img from "../assets/slay.webp"
import { useState } from "react";
import Img1 from "../assets/scandal.webp";
import Img2 from "../assets/miss dior.webp";
import { Link } from "react-router";


function Randoms() {
    const [idea, setIdea] = useState("");
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!idea.trim() || !email.trim()) return;
        setIdea("")
        setEmail("")
        setSubmitted(true);

        setTimeout(() => {
            setSubmitted(false);
        }, 3000);
    };
    return (
        <div className=" pt-[100px] md:pt-[60px] bg-main/70 min-h-[100vh]">
            <div className="container">
                <h1 data-aos="fade-down" className="text-3xl md:text-4xl text-center font-bold text-pink-700 text-shadow-[0_2px_12px_rgba(255,255,255,1)] ">Time To Slay </h1>
                <h2 data-aos="fade-down" data-aos-delay="200" className="text-center text-gray-800 py-5">we got you all the trending items you once dreamed about</h2>
                <div className="flex justify-between flex-wrap md:flex-nowrap " >
                    <img src={Img}
                        data-aos="zoom-in"
                        className="w-[70%] md:w-[35%] md:mt-[50px] mx-auto md:mx-0"
                        alt="" />
                    <div className="w-full md:w-[50%] mt-[40px] md:mt-[70px] text-center ">
                        <h2 data-aos="fade-up" className="text-2xl mb-4  text-pink-700 font-semibold  text-shadow-2xs">First of all drop your ideas</h2>
                        <form action="" onSubmit={handleSubmit}>
                            <input
                                data-aos="fade-up"
                                data-aos-delay="200"
                                onChange={(e) => setIdea(e.target.value)}
                                className="w-full bg-[#eee] p-2 md:p-4 outline-0 rounded-4xl my-2"
                                type="text" value={idea} placeholder="Share Your Thoughts!" />
                            <input
                                data-aos="fade-up"
                                data-aos-delay="300"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-[#eee] p-2 md:p-4 outline-0 rounded-4xl"
                                type="email" name="" id="" placeholder="Add Your Email" />
                            <button
                                data-aos="fade-up"
                                data-aos-delay="400"
                                onChange={(e) => setIdea(e.target.value)}
                                type="submit"
                                className="bg-[#a4c775] text-gray-800 font-semibold cursor-pointer rounded-full my-4 ml-[50%] sm:ml-[70%]  py-2 px-4">Send Now</button>
                        </form>
                        {
                            submitted && <p
                                data-aos="fade-left"
                                className="text-s font-medium transition bg-[#eee] max-w-fit py-2 px-4 m-auto rounded-3xl text-gray-800 "
                            >Thx Baddie Your Idea Is On Our List!</p>
                        }
                    </div>
                </div>
                <div className="text-center md:mt-[50px]">
                    <h1 data-aos="fade-up" className="text-2xl text-pink-800 font-bold p-4" >Trending Items</h1>
                    <p data-aos="fade-up" data-aos-delay="200" className="text-gray-800 mb-8 ">Here Is Our Best-Selling Products</p>
                    <div className="flex flex-wrap md:flex-nowrap">
                        <div data-aos="zoom-in" data-aos-delay="200" className=" flex flex-col md:flex-row items-center shadow-md w-[80%] md:w-[40%] rounded-3xl bg-[#eee] my-4 mx-10 min-h-[300px]">
                            <img className="w-[70px] h-[140px] md:h-[200px] md:w-[100px] m-5" src={Img1} alt="" />
                            <div className="flex flex-col text-center md:text-left space-y-1.5">
                                <h1 className="px-5 font-bold  text-xl">Scandal</h1>
                                <p className="text-sm px-5 h-[60px]">Bold, sweet, and impossible to ignore — your signature scent for
                                    nights out and main-character moments</p>
                                <Link to="/products" className="bg-main min-w-[60px] px-2 py-1 rounded-3xl my-6 md:my-4 mx-auto">Shop Now</Link>
                            </div>
                        </div>
                        <div data-aos="zoom-in" data-aos-delay="200" className=" flex flex-col md:flex-row items-center shadow-md w-[80%] md:w-[40%] rounded-3xl bg-[#eee] my-4 mx-10 min-h-[300px]">
                            <img className="w-[70px] h-[140px] md:h-[200px] md:w-[100px] m-5" src={Img2} alt="" />
                            <div className="flex flex-col text-center md:text-left space-y-1.5">
                                <h1 className="px-5 font-bold  text-xl">Miss Dior</h1>
                                <p className="text-sm px-5 h-[60px]">Soft, romantic, and effortlessly chic — a fresh floral touch that stays with you all day.</p>
                                <Link to="/products" className="bg-main min-w-[60px] px-2 py-1 rounded-3xl my-6 md:my-4 mx-auto">Shop Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}
export default Randoms