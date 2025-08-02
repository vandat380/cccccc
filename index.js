const createStudnet = () => {
    const object1 = {
        id: 2,
        name: 'Nguyen Van B',
        age: 21,
        class123: 'Java'
    };

    const object2 = {
        id: 3,
        name: 'Nguyen Van C',
        age: 22,
        class123: 'Java'
    };

    const newArray = [];
    newArray.push(object1);
    newArray.push(object2);

    return newArray;
};

setTimeout(() => {
    console.log(1234);
}, 0);

const result = createStudnet();
const [student1, student2] = result;
const { id, name, age, class123 } = student1;
console.log(id, name, age, class123);
console.log(student2);
