// 유저가 값을 입력
// + 버튼 클릭시 할일 추가
// delete 버튼 클릭 시 할일 삭제
// check 버튼 클릭 시 할일 완료 표시(밑줄)

let taskInput = document.getElementById("task-input");
let addButton = document.getElementById("add-button");
let taskList = [];
addButton.addEventListener("click", addTask);

function addTask(){
let taskContent = taskInput.value;
 taskList.push(taskContent);
 console.log(taskList);
 render();
}

function render(){
    let resultHTML = '';
    for(let i=0; i<taskList.length; i++){
        resultHTML += `<div class="task-list">
            <div>${taskList[i]}</div>
            <div>
            <button>Check</button>
            <button>Delete</button>
            </div>
            </div>`;
    }
    document.getElementById("task-board").innerHTML = resultHTML;
}