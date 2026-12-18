


const billText = "87";
const friends = 3;
const wallet = 25;


const bill = Number(billText);


const leftover = bill % friends;

const share = (bill - leftover) / friends;

const isEven = friends % 2 === 0;
const isOdd = friends % 2 !== 0;

const canPay = wallet >= share && bill > 0;

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Leftover:", leftover);
console.log("Each friend's share:", share);
console.log("Friends count is even:", isEven);
console.log("Friends count is odd:", isOdd);
console.log("Can pay:", canPay);

// Convert "ten" to a number
console.log('Number("ten"):', Number("ten"));
