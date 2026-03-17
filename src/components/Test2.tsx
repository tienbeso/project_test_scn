const ProductList = () => {
    const products = [
        { id: 101, name: "Điện thoại", price: 500, discount: 50 },
        { id: 102, name: "Laptop", price: 1500, discount: 200 },
        { id: 103, name: "Tai nghe", price: 100, discount: 10 }
    ];

    return (
        <div style={{ textAlign: "center" }}>
        <ul>
            {products.map((product) => {
                const actualPrice = product.price - product.discount;

                return (
                    <li key={product.id}>
                        <p>Tên: {product.name}</p>
                        <p>Giá gốc: {product.price}$</p>
                        <p>Giá sau giảm: {actualPrice}$</p>
                    </li>
                );
            })}
        </ul>
        </div>
    );
};

export default ProductList;
