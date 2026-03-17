// // // import {useState} from 'react'
// // // import reactLogo from './assets/react.svg'
// // // import viteLogo from '/vite.svg'
// // import './App.css'
// // // import Header from "./components/Header.tsx";
// // // import Footer from "./components/Footer.tsx";
// // // import UserDisplay from "./components/UserDisplay.tsx";
// // // import ProductList from "./components/ProductList.tsx";
// // function App() {
// //     return (
// //         <>
// //             <App></App>
// //             {/*<h1>This is Product</h1>*/}
// //             {/*<ProductList />*/}
// //         </>
// //     );
// //     // const [count, setCount] = useState(0)
// //     // const handleIncrement = () => {
// //     //     setCount(count + 1);
// //     // }
// //     //
// //     // return (
// //     //     <>
// //     //         <UserDisplay displayName={'Tien Beso'} clickCount={0} onUpdateClick={handleIncrement}></UserDisplay>
// //     //         <Header></Header>
// //     //         <div>
// //     //             <a href="https://vite.dev" target="_blank">
// //     //                 <img src={viteLogo} className="logo" alt="Vite logo"/>
// //     //             </a>
// //     //             <a href="https://react.dev" target="_blank">
// //     //                 {<img src={reactLogo} className="logo react" alt="React logo"/>}
// //     //             </a>
// //     //         </div>
// //     //         <h1>Vite + React</h1>
// //     //         <div className="card">
// //     //             <button onClick={() => setCount((count) => count + 1)}>
// //     //                 count is {count}
// //     //             </button>
// //     //             <p>
// //     //                 Edit <code>src/App.tsx</code> and save to test HMR
// //     //             </p>
// //     //         </div>
// //     //         <p className="read-the-docs">
// //     //             Click on the Vite and React logos to learn more
// //     //         </p>
// //     //         <Footer></Footer>
// //     //     </>
// //     // )
// // }
// //
// // export default App
//
// // src/App.jsx
// // import Card from './components/Card';
// // import {useEffect, useState} from "react";
// // import Spinner from "./Spinner";
//
// import Card from "./Card";
// import {useEffect, useState} from "react";
// import Spinner from "./Spinner";
// function App() {
//     // const [loading, setLoading] = useState(true);
//     //
//     // useEffect(() => {
//     //     setTimeout(() => {
//     //         setLoading(false);
//     //     }, 20000);
//     // }, []);
//
//     // return (
//     //     <div>
//     //         {loading ? <Spinner /> : <h1>Dữ liệu đã load xong</h1>}
//     //     </div>
//     // );
//     const handleAddToCart = (title: string) => {
//         setLoading(true);
//
//         setTimeout(() => {
//             alert(`Đã thêm "${title}" vào giỏ hàng!`);
//             setLoading(false);
//         }, 2000);
//     };
//     const [loading, setLoading] = useState(true);
//
//     useEffect(() => {
//         setTimeout(() => {
//             setLoading(false);
//         }, 20000);
//     }, []);
//
//     const products = [
//         {
//             image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
//             title: "Đồng hồ thông minh",
//             description: "Thiết kế hiện đại, pin siêu lâu, theo dõi sức khỏe 24/7.",
//             price: 2490000
//         },
//         {
//             image: "https://product.hstatic.net/1000355922/product/89de5baa90974f3693956716ed749482_f4ee0760916340499beaff8c736f67fe_master.jpg",
//             title: "Giày thể thao Nike",
//             description: "Êm ái, nhẹ, phù hợp chạy bộ và tập gym.",
//             price: 1800000
//         },
//         {
//             image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
//             title: "Tai nghe không dây",
//             description: "Âm thanh chất lượng cao, chống ồn chủ động.",
//             price: 3200000
//         },
//     ];
//     return (
//         <div className="min-h-screen bg-gray-50 py-12 px-4">
//             <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
//                 Sản phẩm nổi bật
//             </h1>
//
//             <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//
//                             {loading && <Spinner />}
//                 {products.map((product, index) => (
//                     <Card
//                         key={index}
//                         image={product.image}
//                         title={product.title}
//                         description={product.description}
//                         price={product.price}
//                         onClick={() => handleAddToCart(product.title)}
//                     />
//                 ))}
//             </div>
//         </div>
//     );
// }
//
// export default App;

import { useState, useEffect } from 'react';

interface User {
    id: number;
    name: string;
    email: string;
}
function App() {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const fetchUsers = () => {
        setIsLoading(true);
        setError(null);
        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

        // 3. Xử lý khi yêu cầu hoàn tất (onload)
        xhr.onreadystatechange = () =>  {
            if (xhr.readyState === 4 && xhr.status === 200) {
                try {
                    const data = JSON.parse(xhr.responseText);
                    setUsers(data);
                    setError(null);
                } catch (e) {
                    setError("Lỗi định dạng dữ liệu từ Server");
                }
            } else {
                setError(`Lỗi mạng....`);
            }
            setIsLoading(false);
        };
        xhr.onerror = function () {
            setError("Lỗi kết nối mạng. Không thể gọi API.");
            setIsLoading(false);
        };
        xhr.send();
    };
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchUsers();
    }, []);
    return (
        <div style={{ padding: '20px' }}>
            <h1>Danh sách người dùng (React + TS)</h1>

            {/* Hiển thị trạng thái Loading */}
            {isLoading && <p>Đang tải dữ liệu...</p>}

            {/* Hiển thị thông báo lỗi nếu có */}
            {error && <p style={{ color: 'red' }}>Lỗi: {error}</p>}

            {/* Hiển thị dữ liệu ra View dùng hàm .map() */}
            {!isLoading && !error && (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {users.map((user) => (
                        <li
                            key={user.id}
                            style={{
                                border: '1px solid #ccc',
                                margin: '10px 0',
                                padding: '10px',
                                borderRadius: '8px'
                            }}
                        >
                            <strong>{user.name}</strong> - {user.email}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default App;