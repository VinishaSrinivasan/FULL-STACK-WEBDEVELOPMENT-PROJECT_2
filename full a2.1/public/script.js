const form=document.getElementById("studentForm");
const list=document.getElementById("list");
const msg=document.getElementById("msg");

/* ---------- MESSAGE ---------- */

function showMessage(text,color="green"){
msg.innerText=text;
msg.style.color=color;
setTimeout(()=>msg.innerText="",3000);
}

/* ---------- LOAD STUDENTS ---------- */

async function loadStudents(){

try{

const res=await fetch("/students");
const students=await res.json();

list.innerHTML="";

students.forEach(s=>{

const li=document.createElement("li");

li.innerHTML=`
<div class="student-info">
<strong>${s.name}</strong>
<span>Age: ${s.age}</span>
<span>Grade: ${s.grade}</span>
</div>

<div class="actions">

<button class="btn edit-btn"
onclick="editStudent('${s._id}','${s.name}',${s.age},'${s.grade}')">
✏️ Edit
</button>

<button class="btn delete-btn"
onclick="deleteStudent('${s._id}')">
🗑 Delete
</button>

</div>
`;

list.appendChild(li);

});

}catch(err){
showMessage("Loading Failed","red");
}

}

loadStudents();

/* ---------- EDIT ---------- */

function editStudent(id,name,age,grade){

document.getElementById("studentId").value=id;
document.getElementById("name").value=name;
document.getElementById("age").value=age;
document.getElementById("grade").value=grade;

showMessage("Editing Student","orange");
}

/* ---------- CREATE + UPDATE ---------- */

form.addEventListener("submit",async(e)=>{
e.preventDefault();

const id=studentId.value;
const name=document.getElementById("name").value.trim();
const age=document.getElementById("age").value;
const grade=document.getElementById("grade").value;

/* VALIDATION */

if(name.length<3)
return showMessage("Name must be 3 letters","red");

if(age<1||age>100)
return showMessage("Invalid age","red");

try{

let url="/students";
let method="POST";

if(id){
url=`/students/${id}`;
method="PUT";
}

const res=await fetch(url,{
method,
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,age,grade})
});

const data=await res.json();

if(!res.ok) throw new Error(data.error);

showMessage(id?"Updated Successfully":"Student Added");

form.reset();
studentId.value="";

loadStudents();

}catch(err){
showMessage(err.message,"red");
}

});

/* ---------- DELETE ---------- */

async function deleteStudent(id){

if(!confirm("Delete this student?")) return;

try{

const res=await fetch(`/students/${id}`,{method:"DELETE"});
if(!res.ok) throw new Error();

showMessage("Deleted Successfully");

loadStudents();

}catch{
showMessage("Delete Failed","red");
}

}