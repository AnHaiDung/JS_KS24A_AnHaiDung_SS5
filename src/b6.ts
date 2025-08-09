class Book{
    private title: string;
    private author: string;
    constructor(title: string, author:string){
        this.title = title;
        this.author = author;
    }
    
    getTitle() : string {
        return this.title;
    }
    getAuthor() : string {
        return this.author;
    }
    
}
class Library{
    books: Book[] = [];
    add(book: Book): void{
        this.books.push(book);
    }
    list(){
        this.books.forEach((book,index) =>{
            console.log(`${book.getTitle()}-${book.getAuthor()}`);
        });
    }
}
let book1 = new Book("hai1","haidung1");
let book2 = new Book("hai2","haidung2");
let book3 = new Book("hai3","haidung3");
let book4 = new Book("hai4","haidung4");
let book5 = new Book("hai5","haidung5");
let libary = new Library();
libary.add(book1);
libary.add(book2);
libary.add(book3);
libary.add(book4);
libary.add(book5);
libary.list();