import { showLevels, showTournamentLevels, showMultiplayerLevels } from "./screens.js";

document.getElementById("quickPlay").onclick = () => {
  document.getElementById("menu").classList.add("hidden");
  showLevels();
};

document.getElementById("tournamentPlay").onclick = () => {
  document.getElementById("menu").classList.add("hidden");
  showTournamentLevels();
};

document.getElementById("multiplayerPlay").onclick = () => {
  document.getElementById("menu").classList.add("hidden");
  showMultiplayerLevels();
};
