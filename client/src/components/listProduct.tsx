import React, { useState } from "react";
import pizza from "../images/pizza.jpg";
import bread from "../images/bread.jpg";
import hamburger from "../images/Hamburger.jpg";
import cake from "../images/Cake.jpg";
import type { Product } from '../interface/interface';
import { useDispatch } from "react-redux";

const data = [
    {
        id: 1,
        title: "Pizza",
        image: pizza,
        content: "pizza",
        price: 30,
    },
    {
        id: 2,
        title: "Hamburger",
        image: hamburger,
        content: "Hamburger",
        price: 15,
    },
    {
        id: 3,
        title: "Bread",
        image: bread,
        content: "Bread",
        price: 20,
    },
    {
        id: 4,
        title: "Cake",
        image: cake,
        content: "Cake",
        price: 10,
    },
];
export default function ProductList() {
    const [products, setProducts] = useState<Product[]>(data);
    const dispatch = useDispatch();

    const handleAddToCart = (item: Product, e: React.MouseEvent<HTMLButtonElement>) => {
        const mediaBody = (e.currentTarget.closest(".media-body") as HTMLElement) || null;
        const input = mediaBody?.querySelector('input[type="number"]') as HTMLInputElement | null;
        const qty = input ? parseInt(input.value || "1", 10) || 1 : 1;

        dispatch({
            type: "ADD_TO_CART",
            payload: { ...item, quantity: qty },
        });
    };

    return (
        <div>
            <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
                <div className="panel panel-primary">
                    <div className="panel-heading">
                        <h1 className="panel-title">List Products</h1>
                    </div>
                    <div className="panel-body" id="list-product">
                        {/* danh sách sản phẩm */}
                        {products.map((item: Product, index: number) => {
                            return (
                                <div key={item.id}>
                                    <div className="media product">
                                        <div className="media-left">
                                            <a href="#">
                                                <img
                                                    className="media-object"
                                                    src={item.image}
                                                    alt={item.title}
                                                />
                                            </a>
                                        </div>
                                        <div className="media-body">
                                            <h4 className="media-heading">{item.title}</h4>
                                            <p>
                                                {item.content}
                                            </p>
                                            <input
                                                name={`quantity-product-${item.id}`}
                                                type="number"
                                                defaultValue={1}
                                                min={1}
                                            />
                                            <a data-product={item.id} className="price">
                                                {item.price} USD
                                            </a>
                                            {/* nút Add to Cart (thêm chức năng) */}
                                            <button
                                                className="btn btn-success"
                                                onClick={(e) => handleAddToCart(item, e)}
                                                style={{ marginLeft: 8 }}
                                            >
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
