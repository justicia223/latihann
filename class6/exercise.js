 //Nama:justicia seran
//starting array people
let people = ["Greg", "Mary", "Devon", "James"];

//1.using a foor-loop
console.log(people);

//2.using forEach
people.forEach(function(person) {
    console.log(person);
});
console.log("");

//3.remove grer from the array
people.shift();
console.log("");

//4.remove james from the array
people.pop();
console.log("");

//5.add matt to front array
people.unshift("Matt");
console.log("");

//6.ad my name to the end array
people.push("Tisya");
console.log("");

//7.using for loop, iterate array and console.log-ing mary
for (let i = 0; i < people.length; i++) {
    console.log(people[i]);
    if (people[i] === "Mary") {
        break;
    }
}
console.log("");

//8.using slice array not include mary or matt
let peopleCopy = people.slice();
console.log("Copy:", peopleCopy);
console.log("");

//9.using splice command, remove devon add elizabeth and artie
people  = ["Greg", "Mary", "Devon", "James"];
people.splice(2, 1, "Elizabeth", "Artie")
console.log("");

//10.creat a new variable
let withBob = people.concat("Bob");
console.log("");

//Object Exercise

//starting object
let programming = {
    languagues:["JavaScript", "Python", "Ruby"],
    isChallenging: true,
    isRewarding: true,
    difficulty: 8,
    jokes: "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke"
};

//1.write the command add language "go"
programming.languagues.push("Go");
console.log("");

//2.change difficculty
programming["difficulty"] = 7;
console.log("");

//3.delete keyword command remove key from programming object
delete programming.jokes;
console.log("");

//4.using dot notationn command add new jokes key isfun and value true
programming.isFun = true;
console.log("");

//5.using map() iterate languages array update element “0 - JavaScript, 1 - Python, … ” 0 index and console.log the output
let mappedLangguages = programming.languagues.map(function(languages, index) {
    return index + " - " + languages;
});
console.log("Mapped languages:", mappedLangguages);

