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
// CATEGORIES
// ---------------------------
const categories = [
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
];

// Map full category names to exact file prefixes
const categoryFileKeys = {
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
};

const board = document.getElementById("board");

// ---------------------------
// SONG DATA
// ---------------------------
const songs = {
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
    { seconds: 3, title: "Fireflies", artist: "Owl City", choices: ["Fireflies", "Vanilla Twilight", "Good Time", "Hello Seatle"] }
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
};

// ---------------------------
// CREATE CATEGORY GRID
// ---------------------------
function createCategoryGrid() {
  board.innerHTML = "";

  categories.forEach(cat => {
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

  const songData = songs[category].find(s => s.seconds === seconds);
  if (!songData) {
    alert("Song data not found for this category and duration!");
    return;
  }

  const clipKey = categoryFileKeys[category].clip;
  const fileKey = categoryFileKeys[category].file;

  currentSong = {
    clip: `clips/${clipKey}_${seconds}.mp3`,
    answer: `answers/answers${fileKey}_${seconds}.mp3`,
    album: `albums/albums${fileKey}_${seconds}.jpg`,
    title: songData.title,
    artist: songData.artist,
    choices: songData.choices
  };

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
