class Employee {
    name;
    company;
    phone;
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    getPhone() {
        return this.phone;
    }
    set(phone) {
        this.phone = phone;
    }
    printInfo() {
        console.log(this.name);
        console.log(this.company);
        console.log(this.phone);
    }
}
let employee = new Employee("dung", "HaiDung", "0987654321");
console.log(employee.printInfo());
export {};
//# sourceMappingURL=b3.js.map