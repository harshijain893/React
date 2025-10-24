// const obj=document.getElementById("first");
// obj.style.backgroundColor="yellow";
// let arr=[1,2,34,70]
// const result=arr.filter((num)=>{
//     return num>10;
// })
// console.log(result);
const obj=document.getElementById("root");
obj.innerText="cuttteeee"
obj.style.fontSize="30px";
obj.style.color="blue";
const obj2=document.getElementById("lister");
obj2.style.backgroundColor="pink";

const obj3=document.getElementsByClassName("cute");
Array.from(obj3).forEach(el => {
    el.style.color = "green";
});


const parent_element=document.querySelector(".cute")
console.log(parent_element.parentNode);
function attach(text_append)
{
const parent=document.getElementById("lister");
const element=document.createElement("li");
element.innerHTML=text_append;
element.style.color="green";
parent.appendChild(element);
}



attach("Surya");
attach("Harshi");
attach("Jain");
const ele=document.createElement("h1");
ele.innerHTML="Hello World";
ele.style.color="red";
document.body.appendChild(ele);

const ele3 = document.getElementById("lister");
const textNode = document.createTextNode("bhatura");
ele3.appendChild(textNode);
