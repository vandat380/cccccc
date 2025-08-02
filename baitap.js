const createStudnet = () => {
    const product1 = {
        id: 1,
        name: "Keyboard",
        price: 75
    };

    const product2 = {
        id: 2,
        name: "mouse",
        price: 25,
        stock: 100
    };
    return [product1, product2]; // trả về mảng gồm 2 object
};

const [object1, object2] = createStudnet(); // gọi đúng tên hàm

console.log(object1.name);
console.log(object1.stock);

console.log(object2.name);
console.log(object2.stock);