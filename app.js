class Library{
    constructor(){
        this.books = [];
    }

    addbook(books){
        this.books.push(...books);
    }

    listallbooks(){
        this.books.forEach(function(book, index){
            console.log(`${index + 1}. ${book.name} writen by ${book.author} and it price ${book.price}`);
        })
    }
}

class Books{
    constructor(name, isbn, price, author){
        this.name = name;
        this.isbn = isbn;
        this.price = price;
        this.author = author;
        this.readstatus = false
    }
    info(){
        console.log(`${this.readstatus ? "✅" : "❌" } ${this.name} is written by ${this.author} and you have ${this.readstatus ? "read it" : " not read this book" } is available at amazon at a price range of ${this.price}`);
   
    }

    changereadstatus(){
        this.readstatus = !this.readstatus;
    }
}

let bookstore1= new Library()
let book1 = new Books("Atomic Habits", "9780735211292", 499, "James Clear");

let book2 = new Books("The Alchemist", "9780061122415", 399, "Paulo Coelho");

let book3 = new Books("Clean Code", "9780132350884", 799, "Robert C. Martin");

let book4 = new Books("Rich Dad Poor Dad", "9781612680194", 450, "Robert T. Kiyosaki");

let book5 = new Books("Deep Work", "9781455586691", 550, "Cal Newport");


bookstore1.addbook([book1, book2, book3, book4, book5])