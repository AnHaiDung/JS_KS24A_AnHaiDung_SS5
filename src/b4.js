class Vehicle {
    name;
    year;
    company;
    id;
    constructor(name, year, company, id) {
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }
    getCompany() {
        return this.company;
    }
    setCompany(company) {
        this.company = company;
    }
    printInfor() {
        console.log(this.name);
        console.log(this.year);
        console.log(this.company);
        console.log(this.id);
    }
}
let vehicle = new Vehicle("honda", 2006, "toyota", 1);
console.log(vehicle.printInfor());
export {};
//# sourceMappingURL=b4.js.map