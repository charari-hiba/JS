
let panier=[];

function addItem(name,price){
    let item={
        nom:name,
        prix:price
    }
 panier.push(item);
}

function removeItem(nom){
   panier=panier.filter(item=>item.nom!==nom);
}

function total(){
   return panier.reduce((acc,item)=>acc+item.prix,0);
}

function listItems(){
   
}