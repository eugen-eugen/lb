// Alle 100 Lebensmittel-Daten mit Emoji-Bildern
const allFoods = [
  { id: 1, name: "der Apfel", emoji: "🍎" },
  { id: 2, name: "die Banane", emoji: "🍌" },
  { id: 3, name: "die Orange", emoji: "🍊" },
  { id: 4, name: "die Erdbeere", emoji: "🍓" },
  { id: 5, name: "die Traube", emoji: "🍇" },
  { id: 6, name: "die Wassermelone", emoji: "🍉" },
  { id: 7, name: "die Zitrone", emoji: "🍋" },
  { id: 8, name: "die Kirsche", emoji: "🍒" },
  { id: 9, name: "die Ananas", emoji: "🍍" },
  { id: 10, name: "die Birne", emoji: "🍐" },
  { id: 11, name: "der Pfirsich", emoji: "🍑" },
  { id: 12, name: "die Tomate", emoji: "🍅" },
  { id: 13, name: "die Aubergine", emoji: "🍆" },
  { id: 14, name: "die Karotte", emoji: "🥕" },
  { id: 15, name: "der Mais", emoji: "🌽" },
  { id: 16, name: "die Paprika", emoji: "🌶️" },
  { id: 17, name: "die Gurke", emoji: "🥒" },
  { id: 18, name: "der Brokkoli", emoji: "🥦" },
  { id: 19, name: "der Salat", emoji: "🥬" },
  { id: 20, name: "die Kartoffel", emoji: "🥔" },
  { id: 21, name: "das Brot", emoji: "🍞" },
  { id: 22, name: "das Croissant", emoji: "🥐" },
  { id: 23, name: "der Käse", emoji: "🧀" },
  { id: 24, name: "das Ei", emoji: "🥚" },
  { id: 25, name: "die Milch", emoji: "🥛" },
  { id: 26, name: "das Fleisch", emoji: "🥩" },
  { id: 27, name: "das Hähnchen", emoji: "🍗" },
  { id: 28, name: "der Fisch", emoji: "🐟" },
  { id: 29, name: "die Pizza", emoji: "🍕" },
  { id: 30, name: "der Hamburger", emoji: "🍔" },
  { id: 31, name: "die Pommes", emoji: "🍟" },
  { id: 32, name: "die Nudeln", emoji: "🍝" },
  { id: 33, name: "der Reis", emoji: "🍚" },
  { id: 34, name: "die Suppe", emoji: "🍲" },
  { id: 35, name: "der Kuchen", emoji: "🍰" },
  { id: 36, name: "das Eis", emoji: "🍦" },
  { id: 37, name: "die Schokolade", emoji: "🍫" },
  { id: 38, name: "die Kekse", emoji: "🍪" },
  { id: 39, name: "der Honig", emoji: "🍯" },
  { id: 40, name: "der Pilz", emoji: "🍄" },
  { id: 41, name: "die Avocado", emoji: "🥑" },
  { id: 42, name: "die Kokosnuss", emoji: "🥥" },
  { id: 43, name: "die Kiwi", emoji: "🥝" },
  { id: 44, name: "die Mango", emoji: "🥭" },
  { id: 45, name: "die Blaubeere", emoji: "🫐" },
  { id: 46, name: "die Olive", emoji: "🫒" },
  { id: 47, name: "der Knoblauch", emoji: "🧄" },
  { id: 48, name: "die Zwiebel", emoji: "🧅" },
  { id: 49, name: "der Speck", emoji: "🥓" },
  { id: 50, name: "das Sandwich", emoji: "🥪" },
  { id: 51, name: "der Taco", emoji: "🌮" },
  { id: 52, name: "der Burrito", emoji: "🌯" },
  { id: 53, name: "das Fladenbrot", emoji: "🫓" },
  { id: 54, name: "der Bagel", emoji: "🥯" },
  { id: 55, name: "die Brezel", emoji: "🥨" },
  { id: 56, name: "die Erdnuss", emoji: "🥜" },
  { id: 57, name: "die Kastanie", emoji: "🌰" },
  { id: 58, name: "das Popcorn", emoji: "🍿" },
  { id: 59, name: "die Butter", emoji: "🧈" },
  { id: 60, name: "das Salz", emoji: "🧂" },
  { id: 61, name: "die Dose", emoji: "🥫" },
  { id: 62, name: "der Eintopf", emoji: "🍱" },
  { id: 63, name: "das Curry", emoji: "🍛" },
  { id: 64, name: "das Sushi", emoji: "🍣" },
  { id: 65, name: "die Garnele", emoji: "🍤" },
  { id: 66, name: "der Tintenfisch", emoji: "🦑" },
  { id: 67, name: "die Auster", emoji: "🦪" },
  { id: 68, name: "der Hummer", emoji: "🦞" },
  { id: 69, name: "die Krabbe", emoji: "🦀" },
  { id: 70, name: "das Steak", emoji: "🥩" },
  { id: 71, name: "der Spieß", emoji: "🍢" },
  { id: 72, name: "der Döner", emoji: "🥙" },
  { id: 73, name: "das Falafel", emoji: "🧆" },
  { id: 74, name: "der Blattsalat", emoji: "🥗" },
  { id: 75, name: "die Schüssel", emoji: "🥣" },
  { id: 76, name: "das Ramen", emoji: "🍜" },
  { id: 77, name: "die Spaghetti", emoji: "🍝" },
  { id: 78, name: "der Eistee", emoji: "🧃" },
  { id: 79, name: "der Donut", emoji: "🍩" },
  { id: 80, name: "der Muffin", emoji: "🧁" },
  { id: 81, name: "die Torte", emoji: "🎂" },
  { id: 82, name: "der Pudding", emoji: "🍮" },
  { id: 83, name: "die Waffel", emoji: "🧇" },
  { id: 84, name: "der Pfannkuchen", emoji: "🥞" },
  { id: 85, name: "das Bonbon", emoji: "🍬" },
  { id: 86, name: "der Lolli", emoji: "🍭" },
  { id: 87, name: "die Schokoladentafel", emoji: "🍫" },
  { id: 88, name: "der Kaugummi", emoji: "🫧" },
  { id: 89, name: "das Getränk", emoji: "🥤" },
  { id: 90, name: "der Kaffee", emoji: "☕" },
  { id: 91, name: "der Tee", emoji: "🍵" },
  { id: 92, name: "die Flasche", emoji: "🍾" },
  { id: 93, name: "das Wasser", emoji: "💧" },
  { id: 94, name: "der Saft", emoji: "🧋" },
  { id: 95, name: "der Smoothie", emoji: "🍹" },
  { id: 96, name: "die Marmelade", emoji: "🫙" },
  { id: 97, name: "die Sahne", emoji: "🍶" },
  { id: 98, name: "der Joghurt", emoji: "🥛" },
  { id: 99, name: "das Müsli", emoji: "🥜" },
  { id: 100, name: "die Cornflakes", emoji: "🌾" },
];

// Aktuell angezeigte Lebensmittel und Klick-Zähler
let currentFoods = [];
let clickCount = 0;

// Memo-Spiel Variablen
let memoFoods = [];
let selectedEmoji = null;
let selectedName = null;
let matchedPairs = 0;

// Initialisierung beim Laden der Seite
document.addEventListener("DOMContentLoaded", () => {
  selectRandomFoods();
  renderFoodGrid();
  setupModal();
  updateClickCounter();
  setupGameButtons();
});

// Zufällige 40 Lebensmittel auswählen
function selectRandomFoods() {
  const shuffled = [...allFoods].sort(() => Math.random() - 0.5);
  currentFoods = shuffled.slice(0, 40);
}

// Klick-Zähler aktualisieren
function updateClickCounter() {
  document.getElementById("click-count").textContent = clickCount;
}

// Lebensmittel-Grid rendern
function renderFoodGrid() {
  const grid = document.getElementById("food-grid");
  grid.innerHTML = "";

  currentFoods.forEach((food) => {
    const foodItem = createFoodItem(food);
    grid.appendChild(foodItem);
  });
}

// Timer für automatisches Schließen
let modalCloseTimer = null;

// Modal Setup
function setupModal() {
  const modal = document.getElementById("modal");
  const closeBtn = document.querySelector(".close-btn");

  // Schließen bei Klick auf X
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeModal();
  });

  // Schließen bei beliebigem Klick auf das Modal
  modal.addEventListener("click", () => {
    closeModal();
  });

  // Schließen mit ESC-Taste
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

// Modal öffnen
function openModal(food) {
  const modal = document.getElementById("modal");
  const modalEmoji = document.querySelector(".modal-emoji");
  const modalName = document.querySelector(".modal-name");

  modalEmoji.textContent = food.emoji;
  modalName.textContent = food.name;

  modal.classList.add("active");

  // Timer für automatisches Schließen nach 15 Sekunden
  if (modalCloseTimer) {
    clearTimeout(modalCloseTimer);
  }
  modalCloseTimer = setTimeout(() => {
    closeModal();
  }, 15000);
}

// Modal schließen
function closeModal() {
  const modal = document.getElementById("modal");
  modal.classList.remove("active");

  // Timer löschen
  if (modalCloseTimer) {
    clearTimeout(modalCloseTimer);
    modalCloseTimer = null;
  }
}

// Einzelnes Lebensmittel-Element erstellen
function createFoodItem(food) {
  const div = document.createElement("div");
  div.className = "food-item";
  div.dataset.id = food.id;

  // Emoji als "Bild"
  const emoji = document.createElement("div");
  emoji.style.fontSize = "80px";
  emoji.textContent = food.emoji;

  // Name (zunächst versteckt)
  const name = document.createElement("div");
  name.className = "food-name";
  name.textContent = food.name;

  div.appendChild(emoji);
  div.appendChild(name);

  // Click-Handler zum Öffnen des Modals
  div.addEventListener("click", () => {
    openModal(food);
    div.classList.add("revealed");

    // Klick-Zähler erhöhen
    clickCount++;
    updateClickCounter();

    // Nach 10 Klicks neue zufällige Auswahl
    if (clickCount >= 10) {
      setTimeout(() => {
        clickCount = 0;
        selectRandomFoods();
        renderFoodGrid();
        updateClickCounter();
      }, 300);
    }
  });

  return div;
}

// ========== MEMO-SPIEL ==========

// Button Setup
function setupGameButtons() {
  const memoBtn = document.getElementById("memo-btn");
  const quizBtn = document.getElementById("quiz-btn");

  memoBtn.addEventListener("click", startMemoGame);
  quizBtn.addEventListener("click", backToQuiz);
}

// Memo-Spiel starten
function startMemoGame() {
  // UI umschalten
  document.getElementById("food-grid").style.display = "none";
  document.getElementById("memo-game").style.display = "block";
  document.getElementById("memo-btn").style.display = "none";
  document.getElementById("quiz-btn").style.display = "inline-block";

  // 4 zufällige Lebensmittel auswählen
  const shuffled = [...allFoods].sort(() => Math.random() - 0.5);
  memoFoods = shuffled.slice(0, 4);

  // Spiel zurücksetzen
  selectedEmoji = null;
  selectedName = null;
  matchedPairs = 0;

  renderMemoGame();
}

// Zurück zum Quiz
function backToQuiz() {
  document.getElementById("food-grid").style.display = "grid";
  document.getElementById("memo-game").style.display = "none";
  document.getElementById("memo-btn").style.display = "inline-block";
  document.getElementById("quiz-btn").style.display = "none";
}

// Memo-Spiel rendern
function renderMemoGame() {
  const emojiContainer = document.getElementById("memo-emojis");
  const nameContainer = document.getElementById("memo-names");

  emojiContainer.innerHTML = "";
  nameContainer.innerHTML = "";

  // Emojis mischen
  const shuffledEmojis = [...memoFoods].sort(() => Math.random() - 0.5);

  // Namen mischen
  const shuffledNames = [...memoFoods].sort(() => Math.random() - 0.5);

  // Emoji-Karten erstellen
  shuffledEmojis.forEach((food) => {
    const card = document.createElement("div");
    card.className = "memo-card emoji";
    card.textContent = food.emoji;
    card.dataset.id = food.id;
    card.addEventListener("click", () => selectEmojiCard(card, food));
    emojiContainer.appendChild(card);
  });

  // Namen-Karten erstellen
  shuffledNames.forEach((food) => {
    const card = document.createElement("div");
    card.className = "memo-card name";
    card.textContent = food.name;
    card.dataset.id = food.id;
    card.addEventListener("click", () => selectNameCard(card, food));
    nameContainer.appendChild(card);
  });

  updateMemoScore();
}

// Emoji-Karte auswählen
function selectEmojiCard(card, food) {
  // Ignoriere bereits gematchte Karten
  if (card.classList.contains("matched")) return;

  // Wenn bereits eine Emoji-Karte ausgewählt ist, deselektiere sie
  if (selectedEmoji && selectedEmoji.card !== card) {
    selectedEmoji.card.classList.remove("selected");
  }

  // Neue Auswahl
  selectedEmoji = { card, food };
  card.classList.add("selected");

  // Prüfe auf Match
  checkMatch();
}

// Namen-Karte auswählen
function selectNameCard(card, food) {
  // Ignoriere bereits gematchte Karten
  if (card.classList.contains("matched")) return;

  // Wenn bereits eine Namen-Karte ausgewählt ist, deselektiere sie
  if (selectedName && selectedName.card !== card) {
    selectedName.card.classList.remove("selected");
  }

  // Neue Auswahl
  selectedName = { card, food };
  card.classList.add("selected");

  // Prüfe auf Match
  checkMatch();
}

// Prüfe auf Match
function checkMatch() {
  // Beide Karten müssen ausgewählt sein
  if (!selectedEmoji || !selectedName) return;

  const emojiCard = selectedEmoji.card;
  const nameCard = selectedName.card;

  // Prüfe ob IDs übereinstimmen
  if (selectedEmoji.food.id === selectedName.food.id) {
    // Richtiges Paar!
    emojiCard.classList.remove("selected");
    nameCard.classList.remove("selected");
    emojiCard.classList.add("matched");
    nameCard.classList.add("matched");

    matchedPairs++;
    updateMemoScore();

    // Zurücksetzen
    selectedEmoji = null;
    selectedName = null;

    // Prüfe ob alle Paare gefunden wurden
    if (matchedPairs === 4) {
      setTimeout(() => {
        showSplash();
      }, 500);
    }
  } else {
    // Falsches Paar
    emojiCard.classList.add("wrong");
    nameCard.classList.add("wrong");

    setTimeout(() => {
      emojiCard.classList.remove("selected", "wrong");
      nameCard.classList.remove("selected", "wrong");
      selectedEmoji = null;
      selectedName = null;
    }, 1000);
  }
}

// Memo-Score aktualisieren
function updateMemoScore() {
  document.getElementById("memo-score").textContent = matchedPairs;
}

// Splash-Screen anzeigen
function showSplash() {
  const splash = document.getElementById("splash");
  splash.classList.add("active");

  // Nach 10 Sekunden zurück zum Quiz
  setTimeout(() => {
    splash.classList.remove("active");
    backToQuiz();
  }, 10000);
}
