const questions = [
 {id:1,topic:"Java",q:"What is Java?",a:"Java is a high-level, class-based, object-oriented programming language designed to have as few implementation dependencies as possible.",learned:false},
 {id:2,topic:"Java",q:"What is the difference between JDK, JRE and JVM?",a:"JVM runs Java bytecode. JRE contains the JVM and libraries needed to run Java programs. JDK includes the JRE plus development tools such as the compiler.",learned:false},
 {id:3,topic:"Java",q:"What is object-oriented programming?",a:"OOP is a programming approach based on objects and classes. Its main ideas are encapsulation, inheritance, polymorphism and abstraction.",learned:false},
 {id:4,topic:"Java",q:"What is the difference between == and equals() in Java?",a:"For objects, == compares references. equals() compares logical equality when the class implements it appropriately. For primitive values, == compares values.",learned:false},
 {id:5,topic:"DSA",q:"What is a time complexity?",a:"Time complexity describes how an algorithm's running time grows as the input size grows. It is commonly expressed using Big-O notation.",learned:false},
 {id:6,topic:"DSA",q:"What is the difference between an array and a linked list?",a:"Arrays store elements in indexed, contiguous positions and support fast index access. Linked lists store nodes connected by references and make certain insertions and deletions easier.",learned:false},
 {id:7,topic:"DSA",q:"What is a stack?",a:"A stack is a linear data structure that follows Last In, First Out (LIFO). Common operations are push, pop and peek.",learned:false},
 {id:8,topic:"DSA",q:"What is binary search?",a:"Binary search finds a target in sorted data by repeatedly checking the middle element and discarding half of the remaining search range. Its time complexity is O(log n).",learned:false},
 {id:9,topic:"DBMS",q:"What is a DBMS?",a:"A Database Management System is software used to create, store, retrieve, update and manage data in databases.",learned:false},
 {id:10,topic:"DBMS",q:"What is a primary key?",a:"A primary key is a column or set of columns that uniquely identifies each row in a table. It must contain unique, non-null values.",learned:false},
 {id:11,topic:"DBMS",q:"What is normalization?",a:"Normalization organizes database tables to reduce unnecessary duplication and improve data integrity, often by splitting data into related tables.",learned:false},
 {id:12,topic:"Web",q:"What is the difference between HTML, CSS and JavaScript?",a:"HTML structures web content, CSS controls its presentation and layout, and JavaScript adds behavior and interactivity.",learned:false},
 {id:13,topic:"Web",q:"What is an API?",a:"An Application Programming Interface defines how software components communicate and exchange data or services.",learned:false},
 {id:14,topic:"HR",q:"Tell me about yourself. How should you answer?",a:"Give a concise introduction covering your education, relevant skills, one project or achievement, and the type of opportunity you are seeking. Keep it relevant to the role.",learned:false},
 {id:15,topic:"HR",q:"What are your strengths?",a:"Choose two or three job-relevant strengths and support each with a brief, genuine example from your studies, projects or teamwork.",learned:false},
 {id:16,topic:"HR",q:"Why should we hire you?",a:"Connect your skills, willingness to learn and relevant project experience to the role. Give specific evidence rather than making unsupported claims.",learned:false}
];

const quizQuestions = [
 {q:"Which Java component executes bytecode?",options:["JDK","JVM","JRE","JAR"],answer:1,explain:"The Java Virtual Machine (JVM) executes Java bytecode."},
 {q:"Which data structure follows LIFO?",options:["Queue","Array","Stack","Tree"],answer:2,explain:"A stack follows Last In, First Out."},
 {q:"Which SQL command retrieves data?",options:["SELECT","UPDATE","DELETE","INSERT"],answer:0,explain:"SELECT is used to retrieve rows from a database."},
 {q:"Which technology is used to style web pages?",options:["HTML","CSS","SQL","JVM"],answer:1,explain:"CSS controls the visual style and layout of web pages."},
 {q:"What does HR stand for in recruitment?",options:["High Ranking","Human Resources","Hiring Review","Human Relations"],answer:1,explain:"HR stands for Human Resources."}
];

const state = {topic:"All",search:"",saved:new Set(JSON.parse(localStorage.getItem("savedQuestions")||"[]")),learned:new Set(JSON.parse(localStorage.getItem("learnedQuestions")||"[]"))};
const $ = id => document.getElementById(id);
const topics = ["All",...new Set(questions.map(q=>q.topic))];

function saveState(){
 localStorage.setItem("savedQuestions",JSON.stringify([...state.saved]));
 localStorage.setItem("learnedQuestions",JSON.stringify([...state.learned]));
}
function updateStats(){
 const learned=state.learned.size, total=questions.length, pct=Math.round(learned/total*100);
 $("total-count").textContent=total; $("learned-count").textContent=learned; $("saved-count").textContent=state.saved.size;
 $("hero-count").textContent=learned; $("hero-progress").style.width=pct+"%"; $("hero-percent").textContent=pct+"% completed";
}
function renderFilters(){
 $("filters").innerHTML=topics.map(t=>`<button class="filter-btn ${state.topic===t?"active":""}" data-topic="${t}">${t}</button>`).join("");
 document.querySelectorAll("[data-topic]").forEach(btn=>btn.addEventListener("click",()=>{state.topic=btn.dataset.topic;renderFilters();renderQuestions();}));
}
function card(q){
 const isLearned=state.learned.has(q.id), isSaved=state.saved.has(q.id);
 return `<article class="question-card"><div class="card-top"><span class="tag">${q.topic}</span><span class="tag">${isLearned?"Learned":"To practise"}</span></div><h3>${q.q}</h3><p class="answer">${q.a}</p><div class="card-actions"><button class="small-btn ${isLearned?"learned":""}" data-learn="${q.id}">${isLearned?"✓ Learned":"Mark learned"}</button><button class="small-btn" data-save="${q.id}">${isSaved?"★ Saved":"☆ Save"}</button></div></article>`;
}
function attachCardActions(){
 document.querySelectorAll("[data-learn]").forEach(b=>b.addEventListener("click",()=>{const id=Number(b.dataset.learn);state.learned.has(id)?state.learned.delete(id):state.learned.add(id);saveState();renderQuestions();renderSaved();updateStats();}));
 document.querySelectorAll("[data-save]").forEach(b=>b.addEventListener("click",()=>{const id=Number(b.dataset.save);state.saved.has(id)?state.saved.delete(id):state.saved.add(id);saveState();renderQuestions();renderSaved();updateStats();}));
}
function renderQuestions(){
 const filtered=questions.filter(q=>(state.topic==="All"||q.topic===state.topic)&&(q.q+" "+q.a+" "+q.topic).toLowerCase().includes(state.search));
 $("question-list").innerHTML=filtered.length?filtered.map(card).join(""):'<p class="empty">No matching questions. Try another search or topic.</p>';
 attachCardActions();
}
function renderSaved(){
 const saved=questions.filter(q=>state.saved.has(q.id));
 $("saved-list").innerHTML=saved.length?saved.map(card).join(""):'<p class="empty">You have not saved any questions yet. Use the ☆ Save button in the study library.</p>';
 attachCardActions();
}
$("search").addEventListener("input",e=>{state.search=e.target.value.toLowerCase();renderQuestions();});

let quizIndex=0,score=0,answered=false;
function renderQuiz(){
 const q=quizQuestions[quizIndex%quizQuestions.length]; answered=false;
 $("quiz-number").textContent=`QUESTION ${(quizIndex%quizQuestions.length)+1} OF ${quizQuestions.length}`;
 $("quiz-score").textContent=`Score: ${score}`;
 $("quiz-question").textContent=q.q; $("quiz-feedback").textContent=""; $("next-question").disabled=true;
 $("next-question").textContent=quizIndex%quizQuestions.length===quizQuestions.length-1?"Restart quiz":"Next question";
 $("quiz-options").innerHTML=q.options.map((o,i)=>`<button class="option-btn" data-option="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("");
 document.querySelectorAll("[data-option]").forEach(btn=>btn.addEventListener("click",()=>chooseOption(Number(btn.dataset.option))));
}
function chooseOption(index){
 if(answered)return; answered=true;
 const q=quizQuestions[quizIndex%quizQuestions.length];
 document.querySelectorAll("[data-option]").forEach((btn,i)=>{btn.disabled=true;if(i===q.answer)btn.classList.add("correct");else if(i===index)btn.classList.add("incorrect");});
 if(index===q.answer){score++;$("quiz-feedback").textContent="Correct! "+q.explain;}else{$("quiz-feedback").textContent="Not quite. "+q.explain;}
 $("quiz-score").textContent=`Score: ${score}`;$("next-question").disabled=false;
}
$("next-question").addEventListener("click",()=>{quizIndex++;if(quizIndex%quizQuestions.length===0)score=0;renderQuiz();});
renderFilters();renderQuestions();renderSaved();updateStats();renderQuiz();
