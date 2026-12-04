import { Link, NavLink } from "react-router";
import { LuFlower2 } from "react-icons/lu";
import { FaCartShopping } from "react-icons/fa6";
import Products from "./Products";
function Nav({ setCarVisablity, setProductsOnCar, productsOnCar }) {

    return (
        <div data-aos="fade-down" className="fixed duration-200 z-100 bg-white w-[100%] px-10 py-3">
            <div>
                <div className="flex flex-wrap items-center justify-between gap-5 md:gap-10">
                    <p className=" flex font-bold text-2xl sm:text-3xl m-auto md:m-0 text-main"><LuFlower2 className="m-1" />GirlyStor</p>
                    <ul className="flex items-center justify-between gap-3 sm:gap-10 m-auto md:m-0 sm:text-[18px] ">
                        <NavLink
                            className={({ isPinding, isActive }) => isPinding ? "pinding" : isActive ? "active" : ""}
                            to="/">Home</NavLink>
                        <NavLink
                            className={({ isPinding, isActive }) => isPinding ? "pinding" : isActive ? "active" : ""}
                            to="/about">About</NavLink>
                        <NavLink
                            className={({ isPinding, isActive }) => isPinding ? "pinding" : isActive ? "active" : ""}
                            to="/products">Products</NavLink>
                        <NavLink className={({ isPinding, isActive }) => isPinding ? "pinding" : isActive ? "active" : ""}
                            to="/randoms">Randoms</NavLink>
                        <button
                            onClick={() => setCarVisablity(true)}
                            className="cursor-pointer flex  text-pink-800"><FaCartShopping ></FaCartShopping>
                            {productsOnCar.length > 0 && (<span>{productsOnCar.length}</span>)}
                        </button>
                    </ul>
                </div>
            </div>
        </div>
    );
}
export default Nav