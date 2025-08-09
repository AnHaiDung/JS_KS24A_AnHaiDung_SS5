class Rectangle{
    private width: number;
    private heigth: number;
    constructor(width: number,heigth: number){
        this.width = width;
        this.heigth = heigth;
    }
    getWidth(): number{
        return this.width;
    }
    setWidth(width:number): void{
        this.width = width;
    }
    getHeigth(): number{
        return this.heigth;
    }
    setHeigth(heigth:number): void{
        this.heigth = heigth;
    }
    getS(){
        return this.width*this.heigth;
    }
    getC(){
        return 2*(this.width+this.heigth);
    }
}

let result = new Rectangle(5,10);
console.log(result.getWidth());
console.log(result.getHeigth());
console.log(result.getS());
console.log(result.getC());