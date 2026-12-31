// Connect the official checkout URLs here when they are supplied.
const CHECKOUT_URLS = { basic: "https://pay.cakto.com.br/32htm4u", complete: "https://pay.cakto.com.br/32f657w_1598767" };
const dialog = document.getElementById("checkout");
const planButtons = document.querySelectorAll(".choose");
const nameField = document.getElementById("selected-name");
const priceField = document.getElementById("selected-price");
const titleField = document.getElementById("dialog-title");
const statusField = document.getElementById("checkout-status");
const upgradeBox = document.getElementById("upgrade");
const upgradeButton = document.getElementById("upgrade-btn");
const payButton = document.getElementById("pay");
let selectedPlan = "complete";
const planInfo = {
  basic: { name: "Basic Plan", price: "US$4.99" },
  complete: { name: "Premium Plan", price: "US$9.90" }
};
function choosePlan(plan) {
  selectedPlan = plan;
  nameField.textContent = planInfo[plan].name;
  priceField.textContent = planInfo[plan].price;
  titleField.textContent = plan === "complete" ? "Your world of discovery awaits!" : "Start with the essentials!";
  upgradeBox.hidden = plan === "complete";
  const checkoutUrl = CHECKOUT_URLS[plan];
  statusField.textContent = checkoutUrl
    ? "Your official checkout is ready. Payment will be completed securely with our payment provider."
    : "The official payment link for this plan has not been connected yet. This page will not collect payment details.";
  payButton.disabled = !checkoutUrl;
  payButton.textContent = checkoutUrl ? "CONTINUE TO SECURE CHECKOUT →" : "CHECKOUT LINK NOT CONNECTED";
}
planButtons.forEach(button => button.addEventListener("click", () => {
  choosePlan(button.dataset.plan);
  if (typeof dialog.showModal === "function") dialog.showModal();
}));
upgradeButton.addEventListener("click", () => choosePlan("complete"));
payButton.addEventListener("click", () => {
  const url = CHECKOUT_URLS[selectedPlan];
  if (url) window.location.assign(url);
});
document.querySelectorAll(".answers button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".answers button").forEach(item => item.classList.remove("selected"));
  button.classList.add("selected");
  document.querySelector(".feedback").textContent = button.dataset.answer === "right"
    ? "That's right! The flag belongs to Japan. Great exploring! ✨"
    : "Not quite — take another look and give it another try!";
}));
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener("click", event => {
  const target = document.querySelector(link.getAttribute("href"));
  if (target) { event.preventDefault(); target.scrollIntoView({ behavior: "smooth", block: "start" }); }
}));
const quizData=[
{q:"How old is your child?",s:"Choose the age range that best describes your child.",a:["3–5 years old","6–8 years old","9–11 years old","12–14 years old","15 years or older"]},
{q:"During school breaks and vacations, how do you feel about your child's screen time?",s:"",a:["I wish we could find a better balance.","My child loves screens, and I want that time to be more meaningful.","I would love to find more educational activities.","I want to make screen time more productive."]},
{q:"What if your child could play games and learn something new at the same time?",s:"Imagine your child having fun while discovering countries, flags, maps, and fascinating facts about the world.",a:["That's exactly what I want!","I would love for my child to learn through games.","My child would probably enjoy that.","I want to explore this possibility."]},
{q:"Imagine your child recognizing flags, finding countries on a map, and discovering places around the world...",s:"Would you love to see your child getting excited about these discoveries?",a:["Absolutely! That would be amazing.","My child would love those challenges.","I would enjoy discovering things together.","I want to encourage that curiosity."]},
{q:"What kind of world adventure would your child enjoy the most?",s:"",a:["Discovering countries, flags, and capitals.","Exploring maps and continents.","Playing geography games and challenges.","Learning interesting facts about different cultures.","A little bit of everything!"]},
{q:"What if discovering the world became a game you could play together?",s:"Imagine challenging each other to recognize flags, find countries, and answer geography questions.",a:["I would love to challenge my child!","That would be a wonderful family activity.","My child would enjoy challenging me.","I want more opportunities to learn and play together."]},
{q:"Imagine your child looking at you and saying: 'Can we play one more round?'",s:"Imagine the excitement of seeing your child recognize a flag, discover a country, or answer a geography challenge.",a:["I would absolutely love that!","That would be a wonderful family moment.","I want to give my child that experience.","Let's discover how it works!"]}
];
let quizIndex=0,quizAnswers=Array(7).fill(null);
const qid=id=>document.getElementById(id);
function renderQuizQuestion(){const q=quizData[quizIndex];qid("quiz-intro").hidden=true;qid("quiz-result").hidden=true;qid("quiz-question").hidden=false;qid("quiz-count").textContent=`QUESTION ${quizIndex+1} OF 7`;qid("quiz-progress-fill").style.width=`${(quizIndex+1)/7*100}%`;qid("question-title").textContent=q.q;qid("question-subtitle").textContent=q.s;qid("quiz-options").innerHTML="";q.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="quiz-option"+(quizAnswers[quizIndex]===i?" selected":"");b.textContent=answer;b.onclick=()=>{quizAnswers[quizIndex]=i;renderQuizQuestion()};qid("quiz-options").appendChild(b)});qid("quiz-back").style.visibility=quizIndex===0?"hidden":"visible";qid("quiz-next").disabled=quizAnswers[quizIndex]===null;qid("quiz-next").textContent=quizIndex===6?"SEE MY RESULT →":"NEXT →"}
qid("quiz-start").addEventListener("click",()=>{quizIndex=0;renderQuizQuestion()});
qid("quiz-back").addEventListener("click",()=>{if(quizIndex>0){quizIndex--;renderQuizQuestion()}});
qid("quiz-next").addEventListener("click",()=>{if(quizAnswers[quizIndex]===null)return;if(quizIndex<6){quizIndex++;renderQuizQuestion()}else{qid("quiz-question").hidden=true;qid("quiz-result").hidden=false}});
qid("show-sales").addEventListener("click",()=>{qid("quiz-flow").hidden=true;qid("sales-page").hidden=false;window.scrollTo({top:0,behavior:"smooth"})});
