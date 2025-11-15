document.getElementById("add-task").addEventListener("click", addTask);
document.getElementById("theme-toggle").addEventListener("click", toggleTheme);

document.getElementById("new-task").addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const input = document.getElementById("new-task");
    const text = input.value.trim();

    if (!text) return alert("Iltimos, vazifa kiriting!");

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${text}</span>
        <div>
            <button class="edit" onclick="editTask(this)">O'zgartirish</button>
            <button class="delete" onclick="deleteTask(this)">Dalete</button>
        </div>
    `;

    document.getElementById("todo-list").appendChild(li);
    input.value = "";
}

function editTask(btn) {
    const li = btn.closest("li");
    const span = li.querySelector("span");

    const updated = prompt("Vazifani tahrirlash:", span.innerText);
    if (updated !== null && updated.trim() !== "") {
        span.innerText = updated.trim();
    }
}

function deleteTask(btn) {
    btn.closest("li").remove();
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}
