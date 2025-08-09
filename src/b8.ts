class Book{
    private title: string;
    private author: string;
    private id: number;
    constructor(title: string, author:string,id:number){
        this.title = title;
        this.author = author;
        this.id = id; 
    }
    
    getTitle() : string {
        return this.title;
    }
    getAuthor() : string {
        return this.author;
    }

    getId(): number{
        return this.id;
    }

    setTitle(title: string): void{
        this.title = title;
    }

    setAuthor(author: string): void{
        this.author = author;
    }
    
}
class Library{
    books: Book[] = [];
    add(book: Book): void{
        this.books.push(book);
    }
    list(){
        this.books.forEach((book) =>{
            console.log(`${book.getTitle()}-${book.getAuthor()}`);
        });
    }
    update(id: number,newTitle: string, newAuthor:string ){
        const book = this.books.find(b=>b.getId()==id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
        }
    }
    search(title: string){
        let found = this.books.filter(book => book.getTitle().toLowerCase().includes(title.toLowerCase()));
        if (found.length>0) {
            found.forEach(book =>{
                console.log(`${book.getTitle()}-${book.getAuthor()}`);
            })
        }else{
            console.log(`khong thay`)
        }
    }
}
let book1 = new Book("hai1","haidung1",1);
let book2 = new Book("hai2","haidung2",2);
let book3 = new Book("hai3","haidung3",3);
let book4 = new Book("hai4","haidung4",4);
let book5 = new Book("hai5","haidung5",5);
let libary = new Library();
libary.add(book1);
libary.add(book2);
libary.add(book3);
libary.add(book4);
libary.add(book5);
libary.list();
libary.update(1,"haian","haidung6");
libary.list();
libary.search("hai5")