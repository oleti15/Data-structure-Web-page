let currentDS = "Stack";

let stack = [];
let queue = [];

function showDS(name){

    currentDS = name;

    document.getElementById("title").innerText = name;

    let panel = document.getElementById("operationPanel");

    if(name === "Stack"){

        panel.innerHTML = `
            <h3>Stack Operations</h3>
            <br>

            <input id="value" placeholder="Enter value">

            <br><br>

            <button onclick="push()">Push</button>
            <button onclick="pop()">Pop</button>
            <button onclick="peek()">Peek</button>
        `;

        renderStack();
    }

    if(name === "Queue"){

        panel.innerHTML = `
            <h3>Queue Operations</h3>
            <br>

            <input id="value" placeholder="Enter value">

            <br><br>

            <button onclick="enqueue()">Enqueue</button>
            <button onclick="dequeue()">Dequeue</button>
        `;

        renderQueue();
    }
}

/* STACK */

function push(){

    let value = document.getElementById("value").value;

    if(value==="") return;

    stack.push(value);

    renderStack();

    document.getElementById("value").value="";
}

function pop(){

    stack.pop();

    renderStack();
}

function peek(){

    if(stack.length===0){
        alert("Stack Empty");
        return;
    }

    alert("Top Element : " + stack[stack.length-1]);
}

function renderStack(){

    let visual=document.getElementById("visual");

    visual.innerHTML="";

    visual.className="visual stack-view";

    stack.forEach(item=>{

        let box=document.createElement("div");

        box.className="box";

        box.style.animation="pushAnim 0.4s";

        box.innerText=item;

        visual.appendChild(box);
    });
}

/* QUEUE */

function enqueue(){

    let value=document.getElementById("value").value;

    if(value==="") return;

    queue.push(value);

    renderQueue();

    document.getElementById("value").value="";
}

function dequeue(){

    if(queue.length>0){
        queue.shift();
    }

    renderQueue();
}

function renderQueue(){

    let visual=document.getElementById("visual");

    visual.innerHTML="";

    visual.className="visual queue-view";

    queue.forEach(item=>{

        let box=document.createElement("div");

        box.className="box";

        box.style.animation="enqueueAnim 0.4s";

        box.innerText=item;

        visual.appendChild(box);
    });
}

renderStack();