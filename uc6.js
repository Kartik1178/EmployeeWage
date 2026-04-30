const WAGE_PER_HOUR = 20;
let wages = [];

for (let i = 1; i <= 20; i++) {
    let hrs = Math.floor(Math.random() * 9);
    wages.push(hrs * WAGE_PER_HOUR);
}

console.log("UC6:", wages);
