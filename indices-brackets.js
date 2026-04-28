let myLibrary = [
    ["Belly", "Book of Eli", "Set it Off"],
    ["The Souls of Black Folk", "Revolutionary Suicide", "Their Eyes Were Watching God"],
    ["The Hermitica", "Feed Your Demons", "The Way of the Superior Man"]
];
console.log("Enjoy from this selection of movies!");
console.log(myLibrary[0][0]);
console.log(myLibrary[0][1]);
console.log(myLibrary[0][2]);

console.log("\nEnjoy from this selection of historical texts!");
console.log(myLibrary[1][0]);
console.log(myLibrary[1][1]);
console.log(myLibrary[1][2]);

console.log("\nEnjoy from this selection of self-reflective books!");
console.log(myLibrary[2][0]);
console.log(myLibrary[2][1]);
console.log(myLibrary[2][2]);

let bookSelection = 1;
let movieSelection = 2;

console.log(myLibrary[bookSelection][movieSelection]);

console.log("\nEnjoy "+ myLibrary[0][movieSelection] + " and " + myLibrary[1][bookSelection] + "!");

let row = 2;
let item = 1;
console.log("\nEnjoy " + myLibrary[row][item] + "!");

for (let i = 1; i < myLibrary.length; i++) {      
console.log(myLibrary[i]);
}
