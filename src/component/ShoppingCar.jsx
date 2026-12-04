import { AiFillCloseCircle } from "react-icons/ai"
import { RiDeleteBin6Line } from "react-icons/ri"
import { useState } from "react";
function ShoppingCar(
    {
        visablity,
        products,
        onProductsRemove,
        onClose,
        onQuantityChange,
    }
) {

    const [productToDelete, setProductToDelete] = useState(null);
    return (
        <div className="w-full h-full fixed z-150 bg-[#00000055] shadow-md right-0 top-0 "
            style={{ display: visablity ? "block" : "none" }}
        >
            <div className=" w-[90%] md:w-[60%] h-[80%] bg-white my-[110px] md:my-[80px] mx-auto
            flex flex-col relative
            ">
                <div className="flex bg-main/20 justify-between py-[10px] px-[20px]">
                    <h2>Shopping Car</h2>
                    <button className="text-pink-800"
                        onClick={onClose}
                    >
                        <AiFillCloseCircle className="cursor-pointer"></AiFillCloseCircle>
                    </button>
                </div>
                <div className=" overflow-y-scroll flex flex-col items-startpx-4 " >
                    {products.length === 0 && (<div className="text-center p-8 text-xl opacity-[50%] text-[#6B4E46]" >Your Basket Is Empty!</div>)}
                    {products.map(product => (
                        <div
                            className="flex flex-row justify-between items-center w-full bg-[#fff] py-[10px] px-[20px] b-[3px] b-[#eee] "
                            key={product.id}
                        >
                            <div className="w-[70%] flex gap-5 sm:gap-10" >
                                <img className="max-w-[50px] max-h-[70px]" src={product.image} alt={product.title} />
                                <div className="flex flex-row items-center justify-between gap-4">
                                    <h3>
                                        {product.title}
                                    </h3>
                                    <span>
                                        {(Number(product.price) || 0) * (Number(product.count) || 1)}$
                                    </span>
                                </div>
                            </div>
                            <select
                                className=" outline-0 "
                                value={product.count}
                                onChange={(e) => {
                                    onQuantityChange(product.id, e.target.value)
                                }}
                            >
                                {
                                    [...Array(10).keys()].map(
                                        number => {
                                            const num = number + 1;
                                            return <option value={num} key={num} > {num} </option>
                                        }
                                    )
                                }
                            </select>
                            <button
                                onClick={() => setProductToDelete(product)}
                            >
                                <RiDeleteBin6Line className="cursor-pointer">;
                                </RiDeleteBin6Line>
                            </button>
                        </div>
                    ))}

                </div>
            </div>
            {productToDelete !== null && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 ">
                    <div className="bg-white  rounded-2xl shadow-xl p-6 w-80 text-center space-y-4">
                        <h3 className="text-lg font-bold text-pink-800">Are You Sure?</h3>
                        <p className="text-sm text-gray-600">
                            Do you really want to remove this item from your car?
                        </p>

                        <div className="flex justify-center gap-3 pt-2">
                            <button
                                onClick={() => setProductToDelete(null)}
                                className="px-4 py-2 rounded-xl  text-pink-800 font-bold border  cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    onProductsRemove(productToDelete);
                                    setProductToDelete(null);
                                }}
                                className="px-4 py-2 rounded-xl text-white bg-pink-800  cursor-pointer"
                            >
                                Yes ofc
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>

    );
}
export default ShoppingCar