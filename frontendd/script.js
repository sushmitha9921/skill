const apiUrl = "http://localhost:5000/api";

// Load all users
async function loadUsers() {
    const res = await fetch(`${apiUrl}/users`);
    const users = await res.json();
    const ul = document.getElementById("userList");
    ul.innerHTML = "";
    users.forEach(u => {
        const li = document.createElement("li");
        li.textContent = `${u.name} | Skills: ${u.skills.join(", ")} | Wants: ${u.wants.join(", ")}`;
        ul.appendChild(li);
    });
}

// Add new user
document.getElementById("userForm").addEventListener("submit", async e => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const skills = document.getElementById("skills").value.split(",").map(s => s.trim());
    const wants = document.getElementById("wants").value.split(",").map(s => s.trim());

    await fetch(`${apiUrl}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, skills, wants })
    });

    loadUsers();
});

// Send skill request
document.getElementById("requestForm").addEventListener("submit", async e => {
    e.preventDefault();
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const skill = document.getElementById("skill").value;

    await fetch(`${apiUrl}/requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, skill })
    });

    loadRequests();
});

// Load all requests
async function loadRequests() {
    const res = await fetch(`${apiUrl}/requests`);
    const requests = await res.json();
    const ul = document.getElementById("requestList");
    ul.innerHTML = "";
    requests.forEach(r => {
        const li = document.createElement("li");
        li.textContent = `${r.from} → ${r.to} | Skill: ${r.skill} | Status: ${r.status}`;
        ul.appendChild(li);
    });
}

// Initial load
loadUsers();
loadRequests();