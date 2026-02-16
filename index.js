let todos = document.getElementById("bottom");
let inp = document.getElementById("inp");
let btn = document.getElementById("btn");

const API_URL = "http://localhost:3000/todos";
let oxirgiID = 1;


const getTodos = async () => {
    let response = await axios.get(API_URL);
    let data = response.data;

    todos.innerHTML = "";

    data.forEach((todo) => {
        if (Number(todo.id) > Number(oxirgiID)) {
            oxirgiID = Number(todo.id);
        }

        
        todos.innerHTML += `
            <div class="item">
                <div class="left">
                    <input 
                        type="checkbox" 
                        class="check" 
                        ${todo.done ? "checked" : ""} 
                        onchange="toggleTodo(${todo.id}, this.checked)"
                    />
                    <h2 class="${todo.done ? "checked" : ""}">${todo.title}</h2>
                </div>
                <div class="right">
                    <button  onClick="editTodo(${todo.id})" class="btn" >edit</button>
                    <button onClick="deleteTodo(${todo.id})" class="BTN" id="BTN">delete</button>
                </div>
            </div>
        `;
    });
};


const toggleTodo = async (todoId, isChecked) => {
    try {
        console.log("ishladi");
        
        const res = await axios.get(`${API_URL}/${todoId}`);
        const currentTodo = res.data;

        await axios.put(`${API_URL}/${todoId}`, {
            id: todoId,
            title: currentTodo.title,
            done: isChecked,
        });

        getTodos();
    } catch (error) {
        console.error("Update xatosi:", error);
    }
};


btn.addEventListener("click", async () => {
    const todoText = inp.value.trim();

    if (!todoText) return;

    try {
        await axios.post(API_URL, {
            id: oxirgiID + 1 + "",
            title: todoText,
            done: false,
        });

        oxirgiID++;
        inp.value = "";
        getTodos();

    } catch (err) {
        console.error("Qo‘shishda xato:", err);
    }
});


inp.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        btn.click();
    }
});


const editTodo = async (todoId) => {
    try {
        let newTodo = prompt("Todonni yangilang:");

        if (!newTodo || !newTodo.trim()) return;

        const res = await axios.get(`${API_URL}/${todoId}`);
        const currentTodo = res.data;

        await axios.put(`${API_URL}/${todoId}`, {
            id: todoId,
            title: newTodo,
            done: currentTodo.done,
        });

        getTodos();

    } catch (error) {
        console.error("Edit qilishda xatolik:", error);
    }
};


const deleteTodo = async (todoId) => {
    try {
        await axios.delete(`${API_URL}/${todoId}`);
        getTodos();

    } catch (error) {
        console.error("O‘chirishda xatolik:", error);
    }
};

getTodos();
