import { Outlet } from "react-router";
import Nav from "./Nav";
import ShoppingCar from "./ShoppingCar";
import { useState } from "react";
import Footer from "../Footer";


function Layout() {

    const [carVisablity, setCarVisablity] = useState(false);
    const [productsOnCar, setProductsOnCar] = useState([]);
    const addProductsToCar = (product) => {
        setProductsOnCar((prev) => {
            const isAlreadyInCar = prev.some((item) =>
                item.id === product.id);
            if (isAlreadyInCar) {
                return prev;
            }
            return [...prev, { ...product, count: 1 }];
        });
    };

    const onQuantityChange = (productId, count) => {
        setProductsOnCar((oldState) => {
            const productsIndex = oldState.findIndex((item) => item.id === productId);
            if (productsIndex !== -1) {
                oldState[productsIndex].count = count;
            }
            return [...oldState];
        })
    }

    const onProductsRemove = (product) => {
        setProductsOnCar((oldState) => {
            const productsIndex = oldState.findIndex((item) => item.id === product.id);
            if (productsIndex !== -1) {
                oldState.splice(productsIndex, 1);
            }
            return [...oldState];
        })
    }

    return (
        <div>
            <Nav productsOnCar={productsOnCar} setCarVisablity={setCarVisablity} setProductsOnCar={setProductsOnCar} ></Nav>
            <ShoppingCar onQuantityChange={onQuantityChange}
                visablity={carVisablity}
                onClose={() => setCarVisablity(false)}
                products={productsOnCar}
                onProductsRemove={onProductsRemove} ></ShoppingCar>
            <Outlet context={{ addProductsToCar }}></Outlet>
            <Footer></Footer>
        </div>
    );
}
export default Layout