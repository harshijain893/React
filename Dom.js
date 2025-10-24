let arr=[1,2,3,4,5];
let result=arr.map(x=>x*2);
console.log(result); // [2,4,6,8,10]
let result1=arr.filter(x=>x%2==0);
console.log(result1); 
let result3=arr.reduce((acc,x)=>acc+x,0);
console.log(result3); // 15


let sum = arr.reduce((acc, curr) => acc + curr, 0);

console.log(sum); // Output: 15
