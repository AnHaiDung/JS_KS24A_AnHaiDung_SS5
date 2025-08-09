class Rectangle {
    width;
    heigth;
    constructor(width, heigth) {
        this.width = width;
        this.heigth = heigth;
    }
    getWidth() {
        return this.width;
    }
    setWidth(width) {
        this.width = width;
    }
    getHeigth() {
        return this.heigth;
    }
    setHeigth(heigth) {
        this.heigth = heigth;
    }
    getS() {
        return this.width * this.heigth;
    }
    getC() {
        return 2 * (this.width + this.heigth);
    }
}
let result = new Rectangle(5, 10);
console.log(result.getWidth());
console.log(result.getHeigth());
console.log(result.getS());
console.log(result.getC());
export {};
//# sourceMappingURL=b5.js.map