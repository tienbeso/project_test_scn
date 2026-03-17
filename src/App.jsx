// src/App.jsx
import Card from './components/Card.jsx';
import Spinner from './components/Spinner';
import {useEffect, useState} from "react";
import FullPageLoader from "./components/FullPageLoader.jsx";

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 2000);
    }, []);

    // return (
    //     <div>
    //         {loading ? <Spinner /> : <h1>Dữ liệu đã load xong</h1>}
    //     </div>
    // );
    const [appIsInitializing, setAppIsInitializing] = useState(true);
    const handleAddToCart = (title) => {
        alert(`Đã thêm "${title}" vào giỏ hàng!`);
    };

    const products = [
        {
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
            title: "Đồng hồ thông minh",
            description: "Thiết kế hiện đại, pin siêu lâu, theo dõi sức khỏe 24/7.",
            price: 2490000
        },
        {
            image: "https://images.unsplash.com/photo-1572569511254-d89a9c0b4e0a?w=500",
            title: "Giày thể thao Nike",
            description: "Êm ái, nhẹ, phù hợp chạy bộ và tập gym.",
            price: 1800000
        },
        {
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
            title: "Tai nghe không dây",
            description: "Âm thanh chất lượng cao, chống ồn chủ động.",
            price: 3200000
        },
    ];

    return (
        <>
            <div>
                {loading ? <Spinner /> : <h1>Dữ liệu đã load xong</h1>}
            </div>
        {appIsInitializing && <FullPageLoader />}
        {isLoading && <Spinner/>}
        {isLoading && <Spinner size="lg" color="blue" message="Đang tải sản phẩm..." />}
         <div className="min-h-screen bg-gray-50 py-12 px-4">
             <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
                 Sản phẩm nổi bật
            </h1>
             <div>
                 {loading ? <Spinner /> : <h1>Dữ liệu đã load xong</h1>}
             </div>
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {products.map((product, index) => (
                     <Card
                        key={index}
                        image={product.image}
                         title={product.title}
                         description={product.description}
                         price={product.price}
                        onClick={() => handleAddToCart(product.title)}
                     />
                 ))}
             </div>
         </div>
            </>
    );

}

export default App;