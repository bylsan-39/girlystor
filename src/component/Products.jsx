import Img1 from "../assets/scandal.webp"
import Img2 from "../assets/gucci.webp"
import Img3 from "../assets/j'adore.webp"
import Img4 from "../assets/goodlady.webp"
import Img5 from "../assets/Yls.webp"
import Img6 from "../assets/miss dior.webp"
import { FaStar } from "react-icons/fa6"
import { FaCartShopping } from "react-icons/fa6";
import { useOutletContext } from "react-router"

const ProductsData = [
    {
        id: 1,
        image: Img1,
        title: "Scandal",
        rating: 5.0,
        price: 30,
        aosDelay: "400",
    },
    {
        id: 2,
        image: Img2,
        title: "Gucci Flora",
        rating: 4.5,
        price: 25,
        aosDelay: "600",
    },
    {
        id: 3,
        image: Img3,
        title: "J'adore",
        rating: 4.7,
        price: 23,
        aosDelay: "800",
    },
    {
        id: 4,
        image: Img4,
        title: "Good Girl",
        rating: 4.4,
        price: 28,
        aosDelay: "1000",
    },
    {
        id: 5,
        image: Img5,
        title: "YSl",
        rating: 4.4,
        price: 30,
        aosDelay: "200",
    },
    {
        id: 6,
        image: Img6,
        title: "Miss Dior",
        rating: 4.4,
        price: 25,
        aosDelay: "400",
    },
]

function Products() {
    const { addProductsToCar } = useOutletContext();
    return (
        <div className="pt-[100px]  bg-main/30 min-h-[100vh]">
            <div className="container">
                <h1 data-aos="fade-down" className="font-bold text-2xl sm:text-3xl md:text-4xl p-5 text-center text-main text-shadow-[0_2px_15px_rgba(255,255,255,1)] ">Welcome To Our Products Section</h1>
                <p data-aos="fade-down" className="text-center text-[#6B4E46]">Choose What Will Make You Glow Like Never Before!</p>
                <div>
                    <h2 data-aos="zoom-in" data-aos-delay="400" className="font-bold text-xl md:text-3xl my-10 text-pink-800 text-center"> Perfume Section</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
                    place-items-center gap-5">
                        {
                            ProductsData.map((data, index) => (
                                <div>
                                    <div data-aos="fade-down"
                                        data-aos-delay={data.aosDelay}
                                        key={data.id || index}
                                        className="space-y-3 z-2 bg-[#f5f5dc] relative w-[200px] h-[350px] shadow-md rounded-2xl
                                ">
                                        <div className="h-[60%] w-[80%] absolute left-[10%] p-[10px] top-[10%] rounded-xl bg-main/30">
                                            <img src={data.image} alt=""
                                                className="max-w-[100px] h-[170px] m-auto" />
                                        </div>
                                        <div className="text-left pl-[10%] absolute bottom-[20px] ">
                                            <h3 className="font-semibold ">{data.title}</h3>
                                            <div className="flex items-center gap-1 text-[#6B4E46]">
                                                <span className="text-yellow-500 font-bold" > {data.rating}</span>
                                                <FaStar className="text-yellow-500 "></FaStar>
                                            </div>
                                            <span >Price: <span className="font-bold"> {data.price}$ </span></span>
                                            <button
                                                onClick={() => addProductsToCar(data)}
                                                className="ml-15 cursor-pointer">
                                                <FaCartShopping className=" absloute text-pink-800 text-xl cursor-pointer " />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>

                </div>
            </div>

        </div >
    );
}
export default Products