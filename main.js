const hamburger = document.getElementById("hamburger");
const mobilemenu = document.getElementById("mobilemenu");
hamburger.addEventListener("click", function () {
  if (mobilemenu.classList.contains("hidden")) {
    mobilemenu.classList.replace("hidden", "block");
  } else {
    mobilemenu.classList.add("hidden");
  }
});
