let map = new Map();

for (let i=1;i<=20;i++){
    let wage = Math.floor(Math.random()*160);
    map.set(i,wage);
}

let total = Array.from(map.values())
    .reduce((a,b)=>a+b,0);

console.log("UC8 Map:", map);
console.log("Total:", total);
