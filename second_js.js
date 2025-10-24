// // let obj={
// //     name:"Harshi",
// //     classie:"12th",
// // }
// // const {name,classie}=obj;
// // console.log(name);
// // //jo var hota hai vo block scope nahi hota
// // const key=Object.keys(obj);
// // for (let i=0;i<key.length;i++)
// // {
// //     console.log(obj[key[i]]);
// // }
// // for (let key in obj)
// // {
// //     console.log(key);
// // }
// // //for in loop se keys access kar sakte hai .create se inherited properties access nahi kar salte
// // //enumerable ka matlab ye hota hasi ki for in looop me uska access ho saktya hau par niormal access nahi ho sakta
// // // for in loop inherit  wsle ko print karegas bas enumerable ko nahi haina
// // const arr=[10,20,30,40];
// // for (let key in arr)
// // {
// //     console.log(key);
// // }
// // //for of loop object ke liye nahi hota kyuki object iterable nahi hota
// // //object iterable nahi hota
// // let string="Harshi Jain";
// // for (let char of string)
// // {
// //     console.log(char);
// // }
// // function surya(a)
// // {
// //     console.log("Hello Surya");
// //     console.log(a);

// // }
// // function fun()
// // {
// //     console.log("39");
// // }
// // function names(fun)
// // {
// //     console.log("Hello Harshi");
// //     fun();
// // }
// // names(fun);
// // surya(5);
// // function fetchData()
// // {
// //     console.log("Fetching Data");
// // }
// // setInterval(fetchData,2000);
// // function surya(fun)
// // {
// // console.log("Suryas");
// // fun();
// // }
// // const greet=function ()
// // {
// //     console.log("Helllo Harshi");

// // }
// // surya(greet);
// let arr=[5,20,30,40,50];
// // arr.forEach(function(num)
// // {
// //     console.log(num);
// // })
// // arr.forEach((num)=>console.log(num));
// // arr.forEach((num,index,arr)=>{
// //     console.log(num,index)});
// //     arr.forEach((num,index,arr)=>{
// //    arr[index]=num*2;});
// //    console.log(arr);
// const result=arr.filter((num)=>{
//     return num%2==0;
// })
// console.log(result);
// const students=[
//     {
//         name:"Hrshi",
//         marks:87,
//         age:17
//     },
//     {
//         name:"Uttam",
//         marks:39,
//         age:18
//     },
//     {
//         name:"Surya",
//         marks:55,
//         age:17
//     }
    
// ]
// // const failures=students.filter((student)=>{
// //     return student.marks<49;
// // })
// // console.log(failures);
// // const failures=students.filter((student)=>student.marks<49);

// // console.log(failures);
// // const failures=students.filter((marks)=>marks<49);

// // console.log(failures);
// const arr2=[7,56,566,39]
// const newarr=arr2.map((num)=>num*num);
//  console.log(newarr);
//  const r1=arr2.filter((num)=>num%2==0).map(num=>num*2);
//     console.log(r1);
//     const arr333=[2,7,0];
//     const r2=arr333.reduce((sum,num)=>sum+num,0);
//     console.log(r2);
//     //map me key kuch bhi ho sakta hau Map
//     //javascript ek synchronous single threaded language hai
//     //async me ek kaam complete hone ke baad dusra kaam hota hai
//     //jab memory allocation hota hai toh let  kuch nahi d hota hai  var undefines hota hai
//     //globalThis global object ko point karta hai
//     //node me global browser me window
//     //arrow function me this nahi hota  
//     //sare environmnet me globalThis same hota hai


//     //global scope me this jo hota hai wo window ko point karta hai
//     // console.log(this);
//     // console.log(globalThis);
//     //jab non strict mode me function ke andar this hota hai toh wo global object ko point karta hai
//     function fun()
//     {
//         console.log(this);
//     }
//     fun();
//     //strict mode me this undefined hota hai
//     'use strict'        
//     function fun2()
//     {
//         console.log(this);
//     }
//     fun2();

// const obj={
//     name:"Harshi",
//     greet:function()
//     {
//         console.log(this);
//     }
// }
//    obj.greet();
let obj={
    name:"rohit",
    age:11,
    greet:function()
    {
        console.log(this);
    }
}
obj.greet();
//arrow fucntion me this surrounding scope ke this ko point karta hia
