class Vehicle{
    public name: string;
    protected year: number;
    private company: string;
    readonly id: number;
    constructor(name: string,year: number,company: string,id:number){
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }
    getCompany():string{
        return this.company;
    }
    
    setCompany (company : string):void {
        this.company = company;
    }

    printInfor(){
        console.log(this.name);
        console.log(this.year);
        console.log(this.company);
        console.log(this.id);
    }
    
}

let vehicle = new Vehicle("honda",2006,"toyota",1);
console.log(vehicle.printInfor());