class Book {
    title;
    author;
    id;
    constructor(title, author, id) {
        this.title = title;
        this.author = author;
        this.id = id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getId() {
        return this.id;
    }
    setTitle(title) {
        this.title = title;
    }
    setAuthor(author) {
        this.author = author;
    }
}
class Library {
    books = [];
    add(book) {
        this.books.push(book);
    }
    list() {
        this.books.forEach((book) => {
            console.log(`${book.getTitle()}-${book.getAuthor()}`);
        });
    }
    update(id, newTitle, newAuthor) {
        const book = this.books.find(b => b.getId() == id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
        }
    }
    search(title) {
        let found = this.books.filter(book => book.getTitle().toLowerCase().includes(title.toLowerCase()));
        if (found.length > 0) {
            found.forEach(book => {
                console.log(`${book.getTitle()}-${book.getAuthor()}`);
            });
        }
        else {
            console.log(`khong thay`);
        }
    }
}
let book1 = new Book("hai1", "haidung1", 1);
let book2 = new Book("hai2", "haidung2", 2);
let book3 = new Book("hai3", "haidung3", 3);
let book4 = new Book("hai4", "haidung4", 4);
let book5 = new Book("hai5", "haidung5", 5);
let libary = new Library();
libary.add(book1);
libary.add(book2);
libary.add(book3);
libary.add(book4);
libary.add(book5);
libary.list();
libary.update(1, "haian", "haidung6");
libary.list();
libary.search("hai5");
export {};
//# sourceMappingURL=b8.js.map