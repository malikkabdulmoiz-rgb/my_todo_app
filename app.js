// START

var userInput = document.getElementById("todoInput");

function addTodo() {

    if (userInput.value === "") {
        alert("Empty Input");
    }

    else{
        var todolist = document.getElementById("list");
        var liElement = document.createElement("li");
        var liText = document.createTextNode(userInput.value);
        liElement.appendChild(liText);
        todolist.appendChild(liElement);

        var deleteBtnElement = document.createElement("button");
        var delBtnText = document.createTextNode("Delete");

        deleteBtnElement.appendChild(delBtnText);
        deleteBtnElement.setAttribute("onclick","deleteSignleItem(this)");

        liElement.appendChild(deleteBtnElement);

         var editBtnElement = document.createElement("button");
         var editBtnText = document.createTextNode("Edit");

         editBtnElement.appendChild(editBtnText);
        editBtnElement.setAttribute("onclick", "editSingleItem(this)");
       
        liElement.appendChild(editBtnElement);

        userInput.value = "";
    }

}

function deleteAll() {
    var list = document.getElementById("list");
    list.innerHTML = "";
}

function deleteSignleItem(btn) {
    btn.parentNode.remove();
}

function editSingleItem(btn) {
    var updateValue = prompt("enter updated Value");
    console.log(btn.parentNode)
    btn.parentNode.childNodes[0].data = updateValue;
}

// END