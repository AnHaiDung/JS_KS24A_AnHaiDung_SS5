class Student{
    id: number;
    age: number;
    email:string;
    constructor(id: number,age: number, email: string){
        this.id = id;
        this.age = age;
        this.email = email;
    }
    getStu(){
        return `${this.id},${this.age},${this.email}`
    }
}

let student = new Student(1,18,"haidung@");
console.log(student.getStu());