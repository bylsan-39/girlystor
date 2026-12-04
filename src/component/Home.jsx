import Img1 from "../assets/sticker.webp"

function Home() {

    return (
        <div className="bg-gradient-to-r from-main to-white min-h-[100vh] pt-[70px] pb-[100px] md:pt-[0px] ">
            <div className="container">
                <div className="flex items-center justify-between flex-wrap sm:flex-nowrap max-h-[100vh]">
                    <div className="w-[100%] sm:w-[50%] text-center mt-[50px] md:mt-[100px]">
                        <h1 data-aos="fade-down" data-aos-delay="0" className="text-3xl md:text-5xl font-bold text-[#FAF3EB] text-shadow-[0_2px_12px_rgba(120,60,80,0.25)] " >GLOW WITH US</h1>
                        <h2 data-aos="fade-down" data-aos-delay="200" className="text-[#6B4E46] mt-[10px] "> You Deserve To Be Pretty</h2>
                        <p data-aos="fade-down" data-aos-delay="400" className="md:mt-[20px] md:w-[75%] m-auto md:leading-loose ">Discover signature
                            scents and everyday beauty essentials crafted to match your mood and highlight your natural radiance.
                            Because your daily routine deserves a touch of effortless charm.</p>
                        <button data-aos="fade-up" data-aos-delay="800" className=" hidden md:block py-2 px-5  mx-auto my-5 cursor-pointer text-xl text-white bg-pink-800  rounded-full">Shop Now!</button>
                    </div>
                    <div className="relative mx-auto">
                        <span className="w-[300px] h-[400px] md:w-[450px] md:h-[550px]
                        md:right-[-10%] top-[10%] rounded-full bg-main absolute
                        opacity-[0.5] blur-xl"></span>
                        <img data-aos="zoom-in" src={Img1} alt=""
                            className="  z-2 relative  sm:ml-[50px] top-[50px] md:top-[80px] w-[70%] md:w-[80%] m-auto " />
                    </div>

                </div>

            </div>
        </div >
    );

}
export default Home