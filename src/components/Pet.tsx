// export interface Pet {
//     name: string,
//     age: number,
// }
//  const PetList = () => {
//     const pets: Pet[] = [
//         { name: "Mèo Mun", age: 2 },
//         { name: "Mèo Vàng", age: 4 },
//         { name: "Mèo Trắng", age: 1 }
//     ];
//      return (
//          <ul>
//              {pets.map((pet, index) => (
//                  <li key={index}>
//                      Tên: {pet.name} - Tuổi: {pet.age}
//                  </li>
//              ))}
//          </ul>
//      );
// }
// export default PetList;

interface Phone {
    model: string;
    brand: string;
    price: number;
}

function PhoneList() {
    const phones: Phone[] = [
        { brand: "Apple", model: "iPhone 15", price: 999 },
        { brand: "Samsung", model: "Galaxy S24", price: 899 },
        { brand: "Xiaomi", model: "Redmi Note 13", price: 299 }
    ];

    return (
        <div>
            {phones.map((phone, index) => (
                <div key={index}>
                    {phone.brand} {phone.model} - Giá: {phone.price} $
                </div>
            ))}
        </div>
    );
}

export default PhoneList;








