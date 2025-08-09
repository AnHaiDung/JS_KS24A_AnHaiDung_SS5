class Employee {
    public name: string;
    protected company: string;
    private phone: string;
    constructor(name: string,company: string,phone: string ) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    getPhone():string{
        return this.phone;
    }
    
    set (phone:string): void{
        this.phone = phone;
    }
    
    printInfo(){
        console.log(this.name);
        console.log(this.company);
        console.log(this.phone);
    }
}

let employee = new Employee("dung","HaiDung","0987654321");
console.log(employee.printInfo());
