class Vehicle {
    name;
    year;
    company;
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    getCar() {
        return `name: ${this.name}, year: ${this.year}, company: ${this.company}`;
    }
}
let car1 = new Vehicle("toyota", 20, "honda");
let car2 = new Vehicle("vin", 10, "fast");
console.log(car1.getCar());
console.log(car2.getCar());
export {};
//# sourceMappingURL=b1.js.map