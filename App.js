// script.js
const story = {
  start: {
    text: "You wake up in a forest. What do you do?",
    choices: [
      { text: "Explore", next: "explore" },
      { text: "Stay put", next: "stay" }
    ]
  },
  explore: {
    text: "You find a cave. Enter or walk past?",
    choices: [
      { text: "Enter", next: "cave" },
      { text: "Walk past", next: "river" }
    ]
  },
  stay: {
    text: "You hear wolves. Run or climb a tree?",
    choices: [
      { text: "Run", next: "run" },
      { text: "Climb", next: "climb" }
    ]
  },
  cave: { text: "You found treasure! 🎉", choices: [] },
  river: { text: "You slipped and fell. Game over.", choices: [] },
  run: { text: "You escaped safely!", choices: [] },
  climb: { text: "You waited out the danger. Smart move!", choices: [] }
};

function showScene(key) {
  const scene = story[key];
  document.getElementById("title").textContent = scene.text;
  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";
  scene.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice.text;
    btn.onclick = () => showScene(choice.next);
    choicesDiv.appendChild(btn);
  });
}

showScene("start");
