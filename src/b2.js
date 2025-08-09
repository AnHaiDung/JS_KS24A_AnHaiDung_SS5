class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    getStu() {
        return `${this.id},${this.age},${this.email}`;
    }
}
let student = new Student(1, 18, "haidung@");
console.log(student.getStu());
export {};
//# sourceMappingURL=b2.js.map