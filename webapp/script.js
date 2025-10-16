let tg = window.Telegram.WebApp;
tg.expand();

const exercises = [
  { name: "Жим лёжа", reps: "3×10", weight: "60 кг" },
  { name: "Присед", reps: "3×12", weight: "80 кг" },
];

function renderList() {
  const container = document.getElementById("exercise-list");
  container.innerHTML = "";
  exercises.forEach(e => {
    const div = document.createElement("div");
    div.innerHTML = `<strong>${e.name}</strong> — ${e.reps}, ${e.weight}`;
    container.appendChild(div);
  });
}

document.getElementById("add-btn").onclick = () => {
  let name = prompt("Упражнение:");
  let reps = prompt("Подходы×повторения:");
  let weight = prompt("Вес:");
  if (name && reps && weight) {
    exercises.push({ name, reps, weight });
    renderList();
  }
};

renderList();
