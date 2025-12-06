let books = [
{ id: 1, titre: "Clean Code", auteur: "R.Martin", prix: 250, stock: 12 }, 
{ id: 2, titre: "You Don't Know JS", auteur: "Kyle Simpson", prix: 180, stock: 5 }, 
{ id: 3, titre: "Eloquent JavaScript", auteur: "Marijn Haverbeke", prix: 150, stock: 0 }
];


function addBook(titre, auteur, prix, stock) {
    //let max=0;
    //for(let i=0;i<books.length;i++){
    //max=books[i].id;
    let max=books[books.length-1].id ; 
    let id = max+1;
    let newBook = { id, titre, auteur, prix, stock };
    books.push(newBook);
}

function getBooksByAuthor(auteur) {
   return  books.filter(book=>book.auteur===auteur);
}

function valeurstock() {
  //return books.reduce((acc,book)=>acc+(book.prix*book.stock),0); VALABLE AUSSI
  let total=0;
  for(let i=0;i<books.length;i++){
   
    total+=books[i].prix*books[i].stock;
  } return total;
}

function updatestock(id, newStock) {
  /*  let book=books.find(book=>book.id===id);
  if(book){
       book.stock=newStock;
   }   */
   for(let i=0;i<books.length;i++){
    if(books[i].id===id){
        books[i].stock=newStock;
    }
   }
 
}

function sortByPrice() {
    return books.sort((a,b)=>a.prix-b.prix);//a et b , car sort compare des chaînes de caractères (ASCII)
}