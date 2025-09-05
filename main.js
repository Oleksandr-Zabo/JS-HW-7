
car = {//1.1
    brand: "Toyota",
    model: "Camry",
    year: 2020,
    colors: ["Red", "Blue", "Green"],
    getCarInfo() {
        return `Марка: ${this.brand}, Модель: ${this.model}, Рік: ${this.year}`;//2.1
    }
};

console.log(`Car Info: ${car.brand} ${car.model}, Primary Color: ${car.colors[0]}`);//1.2

console.log(car.getCarInfo());//2.2

//3
student = {
    name: "John",
    age: 21,
    grade: "A"
};

propertyName = "grade";

console.log(student[propertyName]);

//4
product = {
    name : "Нотбук",
    price : 12000,
    category : "Electronics",
    stock : 30
};

function getProperties(obj) {
    return Object.keys(obj);
}

console.log("Product Properties: ", getProperties(product).join(", "));
