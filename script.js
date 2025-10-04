const listmain = document.getElementById("list-main");
const addbtn = document.getElementById("add-btn");
const todoinput = document.getElementById("todo-input");
const delbtn = document.getElementById("del-btn");    
   
function addToList() {
  const task = todoinput.value.trim();
  if (task === "") {
    return
  }

  const li = document.createElement("li");
  const span = document.createElement("span")
  span.textContent = task;
  listmain.appendChild(li);
  li.appendChild(span)
  todoinput.value = ""; 

  const deltodo = document.createElement("button")
  deltodo.textContent = "Delete"
  deltodo.classList.add("delbtn")
  li.appendChild(deltodo); 

  const updatetodo = document.createElement("button")
  updatetodo.textContent = "Update"
  li.appendChild(updatetodo)

  const cb = document.createElement("input");
  cb.type ="checkbox"
  li.appendChild(cb)

  const input = document.createElement("input")
  input.type = "text"
  input.style.display = "none";
  li.appendChild(input) 

  deltodo.addEventListener("click", function(){
        li.remove();
  });
  
  span.addEventListener("click", function(){
    input.value = span.textContent;
    input.style.display = "inline";
    span.style.display = "none";
});

  updatetodo.addEventListener("click", function(){
    const updatedtask = input.value.trim();
    span.textContent = updatedtask;
    span.style.display = "inline";
    input.style.display = "none";
  });
}

 function deletelist(){
  listmain.innerHTML = ""
}

addbtn.addEventListener("click", addToList);
delbtn.addEventListener("click", deletelist);



