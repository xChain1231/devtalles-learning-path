let numberOfLines: number = 1; // 1. Se declara una variable global

function increaseLineNumber() {
    numberOfLines += 1; // 2. Se incrementa la variable global
}

console.log("Line #:", numberOfLines);

increaseLineNumber();
console.log("Line #:", numberOfLines);

increaseLineNumber();
console.log("Line #:", numberOfLines);

increaseLineNumber();
console.log("Line #:", numberOfLines);

increaseLineNumber();
console.log("Line #:", numberOfLines);


/*
console.log();

let points: number = 10;

points += 2;

console.log(points + 5);
console.log(points);
console.log(points++);
console.log(points);
*/