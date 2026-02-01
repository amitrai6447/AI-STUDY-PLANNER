

const userId = localStorage.getItem("userId");
if (!userId) window.location.href = "login.html";

const API = "http://localhost:5000/api/study";


function addTask() {
  const subject = document.getElementById("subject").value;
  const duration = document.getElementById("duration").value;

  if (!subject || !duration) return alert("Fill all fields");

  fetch(`${API}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, subject, duration })
  })
    .then(res => res.json())
    .then(() => {
      document.getElementById("subject").value = "";
      document.getElementById("duration").value = "";
      loadTasks();
    });
}


function loadTasks() {
  fetch(`${API}/${userId}`)
    .then(res => res.json())
    .then(tasks => {
      const list = document.getElementById("taskList");
      list.innerHTML = "";

      const totalTasks = tasks.length;
      const completedTasks = tasks.filter(t => t.completed).length;
      updateProgress(totalTasks, completedTasks);

      tasks.forEach(t => {
        list.innerHTML += `
          <li>
            <input type="checkbox"
              ${t.completed ? "checked" : ""}
              onchange="markDone('${t._id}')"
            />
            ${t.subject} - ${t.duration} min
          </li>
        `;
      });
    });
}


function markDone(taskId) {
  fetch(`${API}/complete/${taskId}`, {
    method: "PUT"
  }).then(() => loadTasks());
}


let progressChart;

function updateProgress(total, done) {
  const pending = total - done;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);


  const bar = document.getElementById("progressBar");
  bar.style.width = percent + "%";
  bar.innerText = percent + "%";


  const ctx = document
    .getElementById("progressChart")
    .getContext("2d");

  if (progressChart) {
    progressChart.destroy();
  }

  progressChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Completed", "Pending"],
      datasets: [{
        data: [done, pending],
        backgroundColor: ["#4CAF50", "#FF9800"]
      }]
    },
    options: {
      responsive: true
    }
  });
}



loadTasks();

function toggleMenu() {
  document.getElementById("profileMenu").classList.toggle("show");
}

