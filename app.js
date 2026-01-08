class Library{
    constructor(){
        this.books = [];
    }

    addbook(book){
        this.books.push(book);
    }

    listallbooks(){
        this.books.forEach(function(book){
            console.log(book);
        })
    }
}

let BCA = new Library()
BCA.addbook("Javascript with dsa")
BCA.listallbooks()