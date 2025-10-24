// const element=document.getElementsByClassName("form-container")[0];
// element.addEventListener("submit",(event)=>{
//     event.preventDefault();
//     const ele3=document.getElementById("name");
//   console.log(ele3.value);
//   const ele4=document.getElementById("root");
//   ele4.innerText=ele3.value;
// }
// );
// const form=document.querySelector('form');
// form.addEventListener('input',(event)=>{
//     console.log(event.target.value);
// })
 const element=document.getElementsByClassName("form-container")[0];
element.addEventListener('submit',(event)=>{
    event.preventDefault();
    const first=document.getElementById("name");
    const second=document.getElementById("email");
    const ele3=document.getElementById("root");
    ele3.innerText=`Name: ${first.value} Email: ${second.value}`;
});