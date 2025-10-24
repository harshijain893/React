const result={
    q1:"h1",
    q2:"alt",
    q3:"a",
    q4:"br",
    q5:"tr",
};
const form=document.querySelector("form");
form.addEventListener("submit",(event)=>{
    event.preventDefault();
    let score=0;    
    const formData=new FormData(form);
    for(const [name,value] of formData){
        if(result[name]===value){
            score+=1;
        }
    }
    const ele=document.getElementById("root");
    ele.innerText=`Your score is ${score} out of 5`;
});