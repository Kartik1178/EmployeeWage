let wages = [0,80,160,160,80,0,160];

console.log("Total:", wages.reduce((a,b)=>a+b,0));

console.log("Mapped:",
    wages.map(function(w,i){ return "Day " + (i+1) + " = " + w; })
);

console.log("FullTime:", wages.filter(w=>w==160));
console.log("FirstFull:", wages.find(w=>w==160));
console.log("AllFull:", wages.every(w=>w==160));
console.log("AnyPart:", wages.some(w=>w==80));
console.log("WorkingDays:", wages.filter(w=>w>0).length);
