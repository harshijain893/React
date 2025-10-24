// 20 quotes array
const quotes = [
    "The best way to predict the future is to create it.",
    "Believe you can and you’re halfway there.",
    "Don’t watch the clock; do what it does. Keep going.",
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Your time is limited, so don’t waste it living someone else’s life.",
    "Dream big and dare to fail.",
    "It always seems impossible until it’s done.",
    "Start where you are. Use what you have. Do what you can.",
    "Don’t be pushed around by the fears in your mind. Be led by the dreams in your heart.",
    "Great things never come from comfort zones.",
    "The only way to do great work is to love what you do.",
    "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.",
    "Hustle in silence and let your success make the noise.",
    "Do something today that your future self will thank you for.",
    "You don’t have to be perfect to be amazing.",
    "Don’t stop until you’re proud.",
    "Opportunities don’t happen. You create them.",
    "Fall seven times and stand up eight.",
    "Your limitation—it’s only your imagination.",
    "Push yourself, because no one else is going to do it for you."
];
const button=document.getElementById("btn")
button.addEventListener("click",()=>generaterandomQuote(quotes));
// Get the ul element
function generaterandomQuote(quotes) {
const  num=Math.random()*quotes.length;
const index=Math.floor(num);

const quoteList = document.getElementById("quote-list");
quoteList.innerHTML=quotes[index];
}
// setInterval(()=>generaterandomQuote(quotes),2000);
// Loop through quotes and create list items
