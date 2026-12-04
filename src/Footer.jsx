import { FaFacebook, FaInstagram, FaLinkedin, FaRegHeart } from "react-icons/fa6";
import { HiLocationMarker } from "react-icons/hi";
import { MdMessage, MdCall } from "react-icons/md";
import { Link } from "react-router";
function Footer() {
    const FooterLinks = [
        {
            id: 1,
            title: "Home",
            link: "/",

        },
        {
            id: 2,
            title: "About",
            link: "/about",

        },
        {
            id: 3,
            title: "Products",
            link: "/products",

        },
        {
            id: 4,
            title: "Randoms",
            link: "/randoms",

        },

    ]
    return (
        <div className="bg-black/90 text-white ">
            <div className="container">
                <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ">
                    <div className="py-8 px-4 ">
                        <div className=" flex  justify-center items-center font-bold text-main">
                            <h1 className="text-4xl  mb-3 mr-3">
                                GirlyStor
                            </h1>
                            <FaRegHeart className="text-2xl" />
                        </div>
                        <p className="text-center text-gray-300 leading-loose ">
                            Thx For Using Our Website Hope You Had A Good Experience , Enjoy Your Shopping BabyGirl
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:pl-10 mx-auto">
                        <div className="py-8 mx-4">
                            <h1
                                className="text-2xl font-bold mb-3"
                            >Important Links</h1>
                            <ul className="grid grid-cols-2 gap-4 ">
                                <div>
                                    {
                                        FooterLinks.map((data) => (
                                            <li
                                                className="hover:text-main ml-5 "
                                                key={data.id}><Link to={data.link}>{data.title}</Link></li>
                                        ))
                                    }
                                </div>
                                <div className="flex flex-col gap-4 ml-6">
                                    <FaFacebook className="text-xl"></FaFacebook>
                                    <FaInstagram className="text-xl"></FaInstagram>
                                    <FaLinkedin className="text-xl"></FaLinkedin>
                                </div>
                            </ul>
                        </div>
                    </div>
                    <div className="py-8 px-4 mx-auto">
                        <h1 className="text-2xl font-bold mb-3">Contact Us Any Time</h1>
                        <div className="flex">
                            <HiLocationMarker className="text-3xl px-1"></HiLocationMarker>
                            <p>: Bylsan , somewhere on the Earth</p>
                        </div>
                        <div className="flex">
                            <MdMessage className="text-3xl px-1"></MdMessage>
                            <p>: ********@gmail.com</p>
                        </div>
                        <div className="flex">
                            <MdCall className="text-3xl px-1"></MdCall>
                            <p>: 0992******</p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
        // made by bylsan with love 2026
    );
}
export default Footer