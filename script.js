let arr=[
    "I want to go Home @4pm",
    "I want to eat Noodles @ 2pm",
    "I Will go out @ 6pm",
    "I Will kill lavanya @ 2am"
]

function display(){
    let trs="";

    for(let i in arr){
        trs+=`
            <tr>
                <td>${arr[i]}</td>
                <td class="del">
                    <button class="del1" onclick="deleteTask(${i});">Delete</button>
                </td>
                <td class="del">
                    <button class="del1" onclick="editTask(${i});">Edit</button>
                </td>
            </tr>
        `
    }

    let table=`
        <table border="1px" class="table">
            ${trs}
        </table>
    `
    console.log(table);
    let refElem=document.getElementById("ref");
    refElem.innerHTML=table;
}

display();

// function deleteTask(index){
//     let res=confirm("want to delete???");
//     if(res==false){
//         return;
//     }
//     arr.splice(index,1);
//     display();
// }


// function editTask(index){
//     let enteredTask=prompt("enter task");
//     if (enteredTask.trim() == "") {
//         alert("please enter task");
//         return;
//     }
//     arr[index]=enteredTask;
//     display();
// }


// function addTask(){
//     let textBoxElem=document.getElementById("textBox");
//     let enteredTask=textBoxElem.value;
//     if(enteredTask.trim()==""){
//         alert("please enter task");
//         return;
//     }
//     arr.push(enteredTask);
//     display();
//     alert("added!!!");
// }


let deleteIndex = null;

function deleteTask(index){
    deleteIndex = index;

    let modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
}

function editTask(index){
    currentIndex = index;
    mode = "edit";

    document.getElementById("modalTitle").innerText = "Edit Task";
    document.getElementById("modalInput").value = arr[index];

    let modal = new bootstrap.Modal(document.getElementById('taskModal'));
    modal.show();
}

function addTask(){
    currentIndex = null;
    mode = "add";

    document.getElementById("modalTitle").innerText = "Add Task";
    document.getElementById("modalInput").value = "";

    let modal = new bootstrap.Modal(document.getElementById('taskModal'));
    modal.show();
}

document.getElementById("saveTask").addEventListener("click", function () {
    let value = document.getElementById("modalInput").value;

    if(value.trim() === ""){
        alert("please enter task");
        return;
    }

    if(mode === "add"){
        arr.push(value);
    } else if(mode === "edit"){
        arr[currentIndex] = value;
    }

    display();

    let modalEl = document.getElementById('taskModal');
    let modal = bootstrap.Modal.getInstance(modalEl);
    modal.hide();
});
