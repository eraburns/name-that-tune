// ---------------------------
// SCREEN MANAGEMENT
// ---------------------------
const screens = {
  s1: document.getElementById("screen1"),
  s2: document.getElementById("screen2"),
  s3: document.getElementById("screen3"),
  s4: document.getElementById("screen4"),
};

function show(screen) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

// START BUTTON
document.getElementById("playBtn").onclick = () => show(screens.s2);

// ---------------------------
// SONG PACKS (SET 1 & SET 2)
// ---------------------------
const packs = {
  set1: {
    folder: "",
    categories: [
      "80s Hits",
      "90s",
      "2000s",
      "2010s",
      "Big on The Internet",
      "Disney & Musicals",
      "Duets",
      "Parenthetical",
      "That Sax!",
      "Woah is Me"
    ],
    // Paste your existing Set 1 categoryFileKeys entries here:
    categoryFileKeys: {
      "80s Hits":            { clip: "80s Hits",     file: "80sHits" },
      "90s":                 { clip: "90s",          file: "90s" },
      "2000s":               { clip: "2000s",        file: "2000s" },
      "2010s":               { clip: "2010s",        file: "2010s" },
      "Big on The Internet": { clip: "Internet",     file: "Internet" },
      "Disney & Musicals":   { clip: "Disney",       file: "Disney" },
      "Duets":               { clip: "Duets",        file: "Duets" },
      "Parenthetical":       { clip: "Parenthetical",file: "Parenthetical" },
      "That Sax!":           { clip: "Sax",          file: "Sax" },
      "Woah is Me":          { clip: "Woah",         file: "Woah" }
    },
    // Paste your existing Set 1 songs entries here:
    songs: {
      "80s Hits": [
        { seconds: 7, title: "Crazy For You", artist: "Madonna", choices: ["Time After Time", "Take My Breath Away ", "Listen To Your Heart", "Crazy For You"] },
        { seconds: 5, title: "Fast Car", artist: "Tracy Chapman", choices: ["These Dreams", "Fast Car", "Drive", "I Miss You"] },
        { seconds: 3, title: "Every Breath You Take", artist: "The Police", choices: ["Head Over Heels", "True", "Every Breath You Take", "Just What I Needed"] }
      ],
      "90s": [
        { seconds: 7, title: "Always Be My Baby", artist: "Mariah Carey", choices: ["Open Arms", "Fantasy", "One Sweet Day", "Always Be My Baby"] },
        { seconds: 5, title: "I'll Be", artist: "Edwin McCain", choices: ["I'll Be", "I Could Not Ask For More", "Name", "Crash Into Me"] },
        { seconds: 3, title: "I Dont Want To Miss A Thing", artist: "Aerosmith", choices: ["Dream On", "Crazy", "I Dont Want To Miss A Thing", "Black Hole Sun"] }
      ],
      "2000s": [
        { seconds: 7, title: "Complicated", artist: "Avril Lavigne", choices: ["Sk8er Boi", "Complicated", "I'm With You", "Losing Grip"] },
        { seconds: 5, title: "The Man Who Can't Be Moved", artist: "The Script", choices: ["Talk You Down", "Breakeven", "For The First Time", "The Man Who Can't Be Moved"] },
        { seconds: 3, title: "Fireflies", artist: "Owl City", choices: ["Fireflies", "Vanilla Twilight", "Good Time", "Hello Seattle"] }
      ],
      "2010s": [
        { seconds: 7, title: "Super Bass", artist: "Nicki Minaj", choices: ["Fly", "Super Bass", "Your Love", "Girls Fall Like Dominoes"] },
        { seconds: 5, title: "Call Me Maybe", artist: "Carly Rae Jepsen", choices: ["I Really Like You", "Wild Ones", "The One That Got Away", "Call Me Maybe"] },
        { seconds: 3, title: "Royals", artist: "Lorde", choices: ["We Are Young", "Electric Love", "Royals", "Love Me Like You Do"] }
      ],
      "Big on The Internet": [
        { seconds: 7, title: "End of Beginning", artist: "Djo", choices: ["Delete Ya", "End of Beginning", "Basic Being Basic", "Charlie's Garden"] },
        { seconds: 5, title: "Opalite", artist: "Taylor Swift", choices: ["The Fate OF Ophelia", "The Life of a Showgirl", "Opalite", "Eldest Daughter"] },
        { seconds: 3, title: "Man I Need", artist: "Olivia Dean", choices: ["Man I Need", "Manchild", "Maneater", "The Man"] }
      ],
      "Disney & Musicals": [
        { seconds: 7, title: "Reflection", artist: "Leah Salonga", choices: ["Beauty And The Beast", "Reflection", "Part of Your World", "Go The Distance"] },
        { seconds: 5, title: "You Are The Music in Me", artist: "Zac Efron and Vanessa Hudgens", choices: ["The Climb", "This Is Me", "You Are The Music in Me", "What Dreams Are Made Of"] },
        { seconds: 3, title: "Into The Unknown", artist: "Idina Menzel", choices: ["Do You Want To Build A Snowman", "For The First Tme In Forever", "Love Is An Open Door", "Into The Unknown"] }
      ],
      "Duets": [
        { seconds: 7, title: "Two Is Better Than One", artist: "Boys Like Girls and Taylor Swift", choices: ["Great Escape", "Hero/Heroine", "Two Is Better Than One", "Five Minutes To Midnight"] },
        { seconds: 5, title: "No Air", artist: "Jordin Sparks and Chris Brown", choices: ["No Air", "Tattoo", "Battlefield", "One Step At a Time"] },
        { seconds: 3, title: "Lucky", artist: "Jason Mraz and Colbie Caillat", choices: ["I'm Yours", "Lucky", "I Won't Give Up", "The Remedy"] }
      ],
      "Parenthetical": [
        { seconds: 7, title: "Big Girls Dont Cry (Personal)", artist: "Fergie", choices: ["Big Girls Dont Cry (Personal)", "(Everything I Do) I Do It for You", "I'd Do Anything For Love (But I Won't Do That)", "Don't You (Forget About Me)"] },
        { seconds: 5, title: "Only Girl (In The World)", artist: "Rihanna", choices: ["Last Friday Night (T.G.I.F)", "Drops Of Jupiter (Tell Me)", "Good Riddance (Time of Your Life)", "Only Girl (In The World)"] },
        { seconds: 3, title: "Single Ladies (Put A Ring On It)", artist: "Beyonce", choices: ["So Easy (To Fall In Love)", "Single Ladies (Put A Ring On It)", "Stop This Song (Love Sick Melody)", "Running Up That Hill (A Deal With God)"] }
      ],
      "That Sax!": [
        { seconds: 7, title: "Problem", artist: "Ariana Grande, Iggy Azalea", choices: ["Into You", "Problem", "7 Rings", "Dangerous Woman"] },
        { seconds: 5, title: "Worth It", artist: "Fifth Harmony", choices: ["Work From Home", "Sledgehammer", "Worth It", "That's My Girl"] },
        { seconds: 3, title: "New Thang", artist: "Redfoo", choices: ["New Thang", "New Life", "New Car", "New Shirt"] }
      ],
      "Woah is Me": [
        { seconds: 7, title: "Viva La Vida", artist: "Coldplay", choices: ["Viva La Vida", "Clocks", "Yellow", "Sparks"] },
        { seconds: 5, title: "Stay", artist: "The Kid Laroi, Justin Bieber", choices: ["Circles", "Girls", "Stay", "Sleep"] },
        { seconds: 3, title: "California Gurls", artist: "Katy Perry, Snoop Dogg", choices: ["Thinking of You", "Hot N Cold", "Wide Awake", "California Gurls"] }
      ]
    }
  },
  set2: {
    folder: "set2",
    categories: [
      "80s Ballads",
      "90s",
      "2000s",
      "The 10s",
      "Tiktok Trends",
      "Disney",
      "Musicals",
      "Boybands",
      "One Hit Wonder",
      "EDM"
    ],
    categoryFileKeys: {
      "80s Ballads":    { clip: "80s Ballads",    file: "80sBallads" },
      "90s":            { clip: "90s",            file: "90s" },
      "2000s":          { clip: "2000s",          file: "2000s" },
      "The 10s":        { clip: "The 10s",        file: "The10s" },
      "Tiktok Trends":  { clip: "Tiktok Trends",  file: "TiktokTrends" },
      "Disney":         { clip: "Disney",         file: "Disney" },
      "Musicals":       { clip: "Musicals",       file: "Musicals" },
      "Boybands":       { clip: "Boybands",       file: "Boybands" },
      "One Hit Wonder": { clip: "One Hit Wonder", file: "OneHitWonder" },
      "EDM":            { clip: "EDM",            file: "EDM" }
    },
    songs: {
      "80s Ballads": [
        { seconds: 7, title: "It Must Have Been Love", artist: "Roxette", choices: ["Time After Time", "Carrie", "It Must Have Been Love", "Running Up That Hill"] },
        { seconds: 5, title: "Total Eclipse of the Heart", artist: "Bonnie Tyler", choices: ["Total Eclipse of the Heart", "Take My Breath Away", "All Out of Love", "Greatest Love Of All"] },
        { seconds: 3, title: "Alone", artist: "Heart", choices: ["The Power of Love", "Alone", "Careless Whisper", "She's Gone"] }
      ],
      "90s": [
        { seconds: 7, title: "Weak", artist: "SWV", choices: ["Tattooed on My Mind", "Weak", "Torn", "Love Fool"] },
        { seconds: 5, title: "Iris", artist: "Goo Goo Dolls", choices: ["Iris", "Wonderwall", "Push", "Creep"] },
        { seconds: 3, title: "Sway", artist: "Bic Runga", choices: ["There She Goes", "Kiss Me", "Sway", "Believe"] }
      ],
      "2000s": [
        { seconds: 7, title: "Beautiful Soul", artist: "Jesse McCartney", choices: ["Beautiful Soul", "You and Me", "I'm All About You", "True"] },
        { seconds: 5, title: "Unwell", artist: "Matchbox 20", choices: ["Unwell", "Deep", "Blind", "Bent"] },
        { seconds: 3, title: "This Love", artist: "Maroon 5", choices: ["Here Without You", "The Reason", "Are You In", "This Love"] }
      ],
      "The 10s": [
        { seconds: 7, title: "I Gotta Feeling", artist: "Black Eyed Peas", choices: ["Time of Our Lives", "Feel This Moment", "Moves Like Jagger", "I Gotta Feeling"] },
        { seconds: 5, title: "Rolling In The Deep", artist: "Adele", choices: ["Rumour Has It", "Set Fire To The Rain", "Rolling In The Deep", "Someone Like You"] },
        { seconds: 3, title: "Baby", artist: "Justin Bieber", choices: ["Sugar", "Baby", "Love", "Honey"] }
      ],
      "Tiktok Trends": [
        { seconds: 7, title: "Sailor Song", artist: "Gigi Perez", choices: ["Ocean Eyes", "Sailor Song", "Dame Un Grrr", "Messy"] },
        { seconds: 5, title: "back to friends", artist: "Sombr", choices: ["back to me", "back at one", "back to december", "back to friends"] },
        { seconds: 3, title: "Gabriella", artist: "KATSEYE", choices: ["Gabriella", "Anna", "Cecelia", "Ophelia"] }
      ],
      "Disney": [
        { seconds: 7, title: "Beauty And The Beast", artist: "Celine Dion and Peabo Bryson", choices: ["Beauty And The Beast", "When You Wish Upon A Star", "Part of Your World", "Go The Distance"] },
        { seconds: 5, title: "A Whole New World", artist: "Brad Kane and Lea Salonga", choices: ["Reflection", "Colors of The Wind", "You'll Be In My Heart", "A Whole New World"] },
        { seconds: 3, title: "Love Is An Open Door", artist: "Kristen Bell and Santino Fontana", choices: ["Do You Want To Build A Snowman", "For The First Tme In Forever", "Love Is An Open Door", "Into The Unknown"] }
      ],
      "Musicals": [
        { seconds: 7, title: "Defying Gravity", artist: "Idina Menzel and Kristin Chenoweth", choices: ["Popular", "Defying Gravity", "Satisfied", "Seasons of Love"] },
        { seconds: 5, title: "Cups", artist: "Anna Kendrick", choices: ["Cups", "Glass", "Mirrors", "Doors"] },
        { seconds: 3, title: "A Million Dreams", artist: "Hugh Jackman, Michelle Williams, and Ziv Zaifman", choices: ["The Greatest Show", "Rewrite The Stars", "Never Enough", "A Million Dreams"] }
      ],
      "Boybands": [
        { seconds: 7, title: "Night Changes", artist: "One Direction", choices: ["Steal My Girl", "Little Things", "Best Song Ever", "Night Changes"] },
        { seconds: 5, title: "Mapa", artist: "SB19", choices: ["Gento", "Mapa", "DAM", "Dungka"] },
        { seconds: 3, title: "Dynamite", artist: "BTS", choices: ["Dynamite", "Butter", "DNA", "Stay"] }
      ],
      "One Hit Wonder": [
        { seconds: 7, title: "Say Something", artist: "A Great Big World", choices: ["Say You Won't Let Go", "Say It Ain't So", "Say Something", "Say It Right"] },
        { seconds: 5, title: "Shut Up and Dance", artist: "WALK THE MOON", choices: ["Anna Sun", "One Foot", "Shut Up and Dance", "Work This Body"] },
        { seconds: 3, title: "Rude", artist: "MAGIC!", choices: ["Shame", "Rude", "Bother", "Bored"] }
      ],
      "EDM": [
        { seconds: 7, title: "Clarity", artist: "Zedd", choices: ["Clarity", "Stay", "Spectrum", "Starving"] },
        { seconds: 5, title: "Closer", artist: "The Chainsmokers", choices: ["Roses", "Closer", "Paris", "Spaces"] },
        { seconds: 3, title: "Titanium", artist: "David Guetta", choices: ["Together", "Memories", "Titanium", "Golden"] }
      ]
    }
  }
};

let currentPackKey = "set1";

function getActivePack() {
  return packs[currentPackKey] || packs.set1;
}

function buildAssetPath(subFolder, fileName) {
  const prefix = getActivePack().folder ? `${getActivePack().folder}/` : "";
  return `${prefix}${subFolder}/${fileName}`;
}

const packSelect = document.getElementById("packSelect");
if (packSelect) {
  packSelect.value = currentPackKey;
  packSelect.addEventListener("change", (e) => {
    currentPackKey = e.target.value;
    stopAllAudio();
    createCategoryGrid();
  });
}

const board = document.getElementById("board");

// ---------------------------
// CREATE CATEGORY GRID
// ---------------------------
function createCategoryGrid() {
  const activePack = getActivePack();
  board.innerHTML = "";

  activePack.categories.forEach(cat => {
    const div = document.createElement("div");
    div.className = "category";
    div.innerHTML = `<h3>${cat}</h3>`;

    [7, 5, 3].forEach(sec => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.textContent = sec + " Seconds";
      btn.onclick = () => startRound(cat, sec, btn);
      div.appendChild(btn);
    });

    board.appendChild(div);
  });
}

createCategoryGrid();

let currentSong = null;

// ---------------------------
// START ROUND
// ---------------------------
function startRound(category, seconds, btn) {
  btn.style.display = "none";
  const activePack = getActivePack();
  const songData = activePack.songs[category]?.find(s => s.seconds === seconds);
  if (!songData) {
    alert("Song data not found for this category and duration!");
    return;
  }
  const keyInfo = activePack.categoryFileKeys[category];
  if (!keyInfo) {
    alert("Category file keys not found for this category!");
    return;
  }

  currentSong = {
    clip: buildAssetPath("clips", `${keyInfo.clip}_${seconds}.mp3`),
    answer: buildAssetPath("answers", `answers${keyInfo.file}_${seconds}.mp3`),
    album: buildAssetPath("albums", `albums${keyInfo.file}_${seconds}.jpg`),
    title: songData.title,
    artist: songData.artist,
    choices: songData.choices
  };

  // Preload the album art in the background as soon as the round starts
  const preloadImg = new Image();
  preloadImg.src = currentSong.album;

  document.getElementById("hintChoices").innerHTML = "";
  show(screens.s3);
  const clipPlayer = document.getElementById("clipPlayer");
  clipPlayer.src = currentSong.clip;
  clipPlayer.play().catch(e => console.log(e));
}

// ---------------------------
// PLAY AGAIN
// ---------------------------
document.getElementById("playAgainBtn").onclick = () => {
  const clipPlayer = document.getElementById("clipPlayer");
  clipPlayer.currentTime = 0;
  clipPlayer.play().catch(e => console.log(e));
};

// ---------------------------
// HINT BUTTON
// ---------------------------
document.getElementById("hintBtn").onclick = () => {
  const area = document.getElementById("hintChoices");
  area.innerHTML = "";

  currentSong.choices
    .slice()
    .sort(() => Math.random() - 0.5)
    .forEach(choice => {
      const btn = document.createElement("button");
      btn.textContent = choice;
      btn.onclick = () => {
        if (choice === currentSong.title) {
          showAnswerScreen();
        } else {
          btn.disabled = true;
          btn.classList.add("choice-removing");
          setTimeout(() => btn.remove(), 240);
        }
      };
      area.appendChild(btn);
    });
};

// ---------------------------
// REVEAL BUTTON
// ---------------------------
document.getElementById("revealBtn").onclick = showAnswerScreen;

// ---------------------------
// ANSWER SCREEN
// ---------------------------
function showAnswerScreen() {
  // Stop clip player so it doesn't overlap answer music
  const clipPlayer = document.getElementById("clipPlayer");
  clipPlayer.pause();
  clipPlayer.currentTime = 0;

  document.getElementById("albumArt").src = currentSong.album;
  document.getElementById("songTitle").textContent = currentSong.title;
  document.getElementById("songArtist").textContent = currentSong.artist;

  show(screens.s4); // Switch screen first

  const answerPlayer = document.getElementById("answerPlayer");
  answerPlayer.src = currentSong.answer;
  answerPlayer.play().catch(e => console.log(e));
}

// ---------------------------
// RETURN TO CATEGORY BUTTONS
// ---------------------------
const returnToCategories = () => {
  stopAllAudio();
  show(screens.s2);
  if (hasBoardCleared()) {
    checkBoardCleared();
    launchSpotifyConfetti();
  }
};

document.getElementById("returnCatBtn").onclick = returnToCategories;
document.getElementById("returnCatBtn2").onclick = returnToCategories;

// ---------------------------
// STOP ALL AUDIO
// ---------------------------
function stopAllAudio() {
  const clip = document.getElementById("clipPlayer");
  const answer = document.getElementById("answerPlayer");

  if (clip) {
    clip.pause();
    try { clip.currentTime = 0; } catch (e) { console.log(e); }
  }

  if (answer) {
    answer.pause();
    try { answer.currentTime = 0; } catch (e) { console.log(e); }
  }
}

// ---------------------------
// BOARD CLEARED & CONFETTI
// ---------------------------
function launchSpotifyConfetti() {
  const colors = ["#1db954", "#1ed760", "#ffffff", "#a7f3d0", "#169c46"];
  const count = 45;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
    piece.style.setProperty("--fall-duration", `${1.8 + Math.random() * 1.2}s`);
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 3400);
  }
}

function hasBoardCleared() {
  const boardEl = document.getElementById("board");
  if (!boardEl) return false;
  const remainingButtons = Array.from(boardEl.querySelectorAll("button")).filter(
    (b) => b.style.display !== "none" && !b.disabled
  );
  return remainingButtons.length === 0;
}

function checkBoardCleared() {
  const box = document.getElementById("boardClearedBox");
  const title = document.getElementById("boardClearedTitle");
  const subtext = document.getElementById("boardClearedSubtext");
  const btn = document.getElementById("nextSetBtn");

  if (!box || !btn) return;

  if (hasBoardCleared()) {
    const isSet2 = currentPackKey === "set2";

    if (title) {
      title.textContent = isSet2 ? "All Sets Cleared!" : "Set 1 Cleared!";
    }
    if (subtext) {
      subtext.textContent = isSet2
        ? "You crushed every category across both sets."
        : "Ready for fresh tracks in the next set?";
    }
    btn.textContent = isSet2 ? "Replay All Sets" : "Play Next Set";

    box.classList.remove("hidden");
  } else {
    box.classList.add("hidden");
  }
}

document.getElementById("nextSetBtn")?.addEventListener("click", () => {
  stopAllAudio();
  currentPackKey = currentPackKey === "set2" ? "set1" : "set2";
  if (packSelect) {
    packSelect.value = currentPackKey;
  }
  createCategoryGrid();
  document.getElementById("boardClearedBox")?.classList.add("hidden");
});
