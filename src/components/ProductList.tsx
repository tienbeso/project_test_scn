import {useState} from "react";
import ProductCard, {type Product} from './ProductCard.tsx';
// import Product from "./components/ProductCard";

const ProductList = () => {
    const [products, setProducts] = useState<Product[]>([
        {id: 1, name: "iPhone 15 Pro", price: 28000000, isLiked: false},
        {id: 2, name: "MacBook Air M2", price: 24000000, isLiked: false},
        {id: 3, name: "AirPods Pro 2", price: 5000000, isLiked: true},
    ]);
    const handleToggleLike = (productID: number) => {
        const updateProduct = products.map(p => {
            if (p.id === productID) {
                return {...p, isLiked: !p.isLiked};
            }
            return p;
        })
        setProducts(updateProduct);
    }
    return (
        <div style={{padding: '20px'}}>
            <h1>Cửa hàng Công nghệ</h1>
            <div style={{color: 'pink' , display: 'flex', flexWrap: 'wrap'}}>
                {/* Duyệt qua mảng sản phẩm trong State để tạo ra các Component Con */}
                {products.map((item) => (
                    <ProductCard
                        key={item.id}         // 'key' giúp Virtual DOM nhận diện phần tử thay đổi
                        product={item}        // Truyền dữ liệu qua Prop 'product'
                        onToggleLike={handleToggleLike} // Truyền hàm xử lý qua Prop 'onToggleLike'
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductList;