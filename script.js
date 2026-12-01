// ======================================
// ITNS NETWORK CASINO
// SUPABASE CONNECTION
// ======================================


const SUPABASE_URL = "https://kabaknsxmsbpzdmumilm.supabase.co";

const SUPABASE_KEY = "sb_publishable_N2AGTmN4OwyE0Na9RB5noA_cbRREzzI";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ======================================
// QUESTION BANK
// Add more questions inside this array.
// difficulty: 1 = easier, 2 = harder
// ======================================


const QUESTIONS = [
  {
    category: "IP ADDRESSING", difficulty: 1,
    question: "How many bits are in an IPv4 address?",
    answers: ["16 bits", "32 bits", "64 bits", "128 bits"],
    correct: 1
  },
  {
    category: "IP ADDRESSING", difficulty: 1,
    question: "How many octets are in an IPv4 address?",
    answers: ["2", "4", "6", "8"],
    correct: 1
  },
  {
    category: "IP ADDRESSING", difficulty: 1,
    question: "What is the default subnet mask for a typical Class C network?",
    answers: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"],
    correct: 2
  },
  {
    category: "NETWORKING BASICS", difficulty: 1,
    question: "What device connects multiple devices within a LAN?",
    answers: ["Switch", "Modem", "Printer", "Projector"],
    correct: 0
  },
  {
    category: "NETWORKING BASICS", difficulty: 1,
    question: "What does LAN stand for?",
    answers: ["Large Access Network", "Local Area Network", "Linked Address Node", "Long Area Network"],
    correct: 1
  },
  {
    category: "NETWORKING BASICS", difficulty: 1,
    question: "What does WAN stand for?",
    answers: ["Wide Area Network", "Wireless Access Node", "Web Address Number", "Wired Area Node"],
    correct: 0
  },
  {
    category: "NETWORKING BASICS", difficulty: 1,
    question: "Which device directs traffic between different networks?",
    answers: ["Hub", "Router", "Keyboard", "Monitor"],
    correct: 1
  },
  {
    category: "NETWORKING BASICS", difficulty: 1,
    question: "What does Wi-Fi allow devices to do?",
    answers: ["Print without ink", "Connect wirelessly to a network", "Increase RAM", "Create a MAC address"],
    correct: 1
  },
  {
    category: "COMMANDS", difficulty: 1,
    question: "Which Windows command displays IP configuration?",
    answers: ["ping", "ipconfig", "mkdir", "format"],
    correct: 1
  },
  {
    category: "COMMANDS", difficulty: 1,
    question: "Which command tests whether another device can be reached?",
    answers: ["ping", "dir", "copy", "shutdown"],
    correct: 0
  },
  {
    category: "COMMANDS", difficulty: 1,
    question: "Which command can show the route packets take?",
    answers: ["ipconfig", "tracert", "hostname", "cls"],
    correct: 1
  },
  {
    category: "COMMANDS", difficulty: 1,
    question: "Which command looks up DNS information?",
    answers: ["nslookup", "tasklist", "chkdsk", "net user"],
    correct: 0
  },
  {
    category: "NETWORKING BASICS", difficulty: 1,
    question: "What does DNS translate domain names into?",
    answers: ["Passwords", "IP addresses", "MAC addresses", "File names"],
    correct: 1
  },
  {
    category: "NETWORKING BASICS", difficulty: 1,
    question: "What does DHCP automatically assign to devices?",
    answers: ["IP configuration", "Computer names only", "Screen resolution", "File permissions"],
    correct: 0
  },
  {
    category: "HARDWARE", difficulty: 1,
    question: "What does NIC stand for?",
    answers: ["Network Interface Card", "Network Internet Connection", "New Internal Cable", "Node Information Center"],
    correct: 0
  },
  {
    category: "HARDWARE", difficulty: 1,
    question: "Which cable is commonly used for wired Ethernet?",
    answers: ["HDMI", "Coaxial only", "Twisted-pair Ethernet cable", "VGA"],
    correct: 2
  },
  {
    category: "HARDWARE", difficulty: 1,
    question: "What does a modem connect a home network to?",
    answers: ["The internet service provider's network", "A keyboard", "A printer cartridge", "A monitor"],
    correct: 0
  },
  {
    category: "NETWORKING BASICS", difficulty: 1,
    question: "What is a MAC address used for?",
    answers: ["Identifying a network interface", "Naming websites", "Encrypting files", "Measuring internet speed"],
    correct: 0
  },
  {
    category: "NETWORKING BASICS", difficulty: 1,
    question: "What does ISP stand for?",
    answers: ["Internet Service Provider", "Internal Switch Port", "Internet Security Program", "Integrated System Protocol"],
    correct: 0
  },
  {
    category: "NETWORKING BASICS", difficulty: 1,
    question: "What is a protocol?",
    answers: ["A set of communication rules", "A type of monitor", "A network cable", "A computer brand"],
    correct: 0
  },
  {
    category: "OSI MODEL", difficulty: 2,
    question: "Which OSI layer is responsible for routing?",
    answers: ["Physical", "Network", "Session", "Presentation"],
    correct: 1
  },
  {
    category: "OSI MODEL", difficulty: 2,
    question: "Which OSI layer works with MAC addresses and frames?",
    answers: ["Application", "Transport", "Data Link", "Session"],
    correct: 2
  },
  {
    category: "OSI MODEL", difficulty: 2,
    question: "How many layers are in the OSI model?",
    answers: ["4", "5", "6", "7"],
    correct: 3
  },
  {
    category: "OSI MODEL", difficulty: 2,
    question: "Which OSI layer is closest to the user?",
    answers: ["Physical", "Application", "Network", "Data Link"],
    correct: 1
  },
  {
    category: "OSI MODEL", difficulty: 2,
    question: "Which OSI layer handles end-to-end transport?",
    answers: ["Transport", "Physical", "Data Link", "Presentation"],
    correct: 0
  },
  {
    category: "SECURITY", difficulty: 2,
    question: "What is the main job of a firewall?",
    answers: ["Cool down a computer", "Filter network traffic", "Assign MAC addresses", "Increase storage"],
    correct: 1
  },
  {
    category: "NETWORKING", difficulty: 2,
    question: "What does VLAN stand for?",
    answers: ["Virtual Local Area Network", "Verified Link Access Number", "Variable LAN Address Node", "Virtual Long Access Network"],
    correct: 0
  },
  {
    category: "NETWORKING", difficulty: 2,
    question: "What is the purpose of a default gateway?",
    answers: ["Connect to networks outside the local network", "Store passwords", "Assign computer names", "Block all traffic"],
    correct: 0
  },
  {
    category: "NETWORKING", difficulty: 2,
    question: "Which protocol is commonly used to send email?",
    answers: ["SMTP", "DHCP", "ARP", "ICMP"],
    correct: 0
  },
  {
    category: "NETWORKING", difficulty: 2,
    question: "Which protocol is commonly used to transfer web pages securely?",
    answers: ["HTTP", "HTTPS", "FTP", "Telnet"],
    correct: 1
  },
  {
    category: "NETWORKING", difficulty: 2,
    question: "What is the purpose of ARP in IPv4 networks?",
    answers: ["Find a MAC address from an IP address on a local network", "Assign IP addresses", "Encrypt web traffic", "Test internet speed"],
    correct: 0
  },
  {
    category: "NETWORKING", difficulty: 2,
    question: "Which protocol is used by the ping command?",
    answers: ["FTP", "ICMP", "SMTP", "DHCP"],
    correct: 1
  },
  {
    category: "NETWORKING", difficulty: 2,
    question: "What is the main difference between a hub and a switch?",
    answers: ["A switch forwards frames based on MAC addresses", "A hub assigns IP addresses", "A switch only works wirelessly", "A hub encrypts traffic"],
    correct: 0
  },
  {
    category: "IP ADDRESSING", difficulty: 2,
    question: "What is the loopback IPv4 address?",
    answers: ["192.168.1.1", "8.8.8.8", "127.0.0.1", "255.255.255.0"],
    correct: 2
  },
  {
    category: "IP ADDRESSING", difficulty: 2,
    question: "Which of these is a private IPv4 address?",
    answers: ["8.8.8.8", "192.168.1.20", "1.1.1.1", "203.0.113.5"],
    correct: 1
  },
  {
    category: "IP ADDRESSING", difficulty: 2,
    question: "What does /24 mean in CIDR notation?",
    answers: ["24 devices exactly", "24 network bits", "24 routers", "24 octets"],
    correct: 1
  },
  {
    category: "SECURITY", difficulty: 2,
    question: "What is phishing?",
    answers: ["A trick used to steal sensitive information", "A network cable type", "A way to speed up Wi-Fi", "A backup method"],
    correct: 0
  },
  {
    category: "SECURITY", difficulty: 2,
    question: "What does encryption do?",
    answers: ["Turns data into a protected coded form", "Deletes every file", "Assigns IP addresses", "Boosts signal strength"],
    correct: 0
  },
  {
    category: "SECURITY", difficulty: 2,
    question: "Which is the strongest password choice?",
    answers: ["password123", "Your first name", "A long, unique passphrase", "12345678"],
    correct: 2
  },
  {
    category: "TROUBLESHOOTING", difficulty: 2,
    question: "What should you check first if a wired PC has no network connection?",
    answers: ["The cable and link lights", "The wallpaper", "The speakers", "The keyboard layout"],
    correct: 0
  },
  {
    category: "TROUBLESHOOTING", difficulty: 2,
    question: "What does an IP address conflict mean?",
    answers: ["Two devices are using the same IP address", "A cable is too long", "The monitor is disconnected", "The DNS name is too short"],
    correct: 0
  }
];


// ======================================
// GAME VARIABLES
// ======================================


let currentMode = "jackpot";
let gameQuestions = [];
let questionIndex = 0;
let questionsAnswered = 0;
let credits = 0;
let streak = 0;
let bestStreak = 0;
let lives = 3;
let correctAnswers = 0;
let answered = false;
let gameFinished = false;
let scoreSaved = false;


let savedGame = JSON.parse(localStorage.getItem("itnsGameStats")) || {
  credits: 0,
  games: 0,
  streak: 0
};


// ======================================
// GENERAL FUNCTIONS
// ======================================


function shuffle(array) {
  const copy = [...array];


  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }


  return copy;
}


function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.add("hidden");
  });


  document.getElementById(id).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}


function updateHome() {
  document.getElementById("creditDisplay").textContent = savedGame.credits;
  document.getElementById("gamesDisplay").textContent = savedGame.games;
  document.getElementById("streakDisplay").textContent = savedGame.streak;
  renderLeaderboard();
}


// ======================================
// START A GAME
// ======================================


function startGame(mode) {
  currentMode = mode;
  questionIndex = 0;
  questionsAnswered = 0;
  credits = 0;
  streak = 0;
  bestStreak = 0;
  lives = 3;
  correctAnswers = 0;
  answered = false;
  gameFinished = false;
  scoreSaved = false;


  if (mode === "vault") {
    const easy = shuffle(QUESTIONS.filter(q => q.difficulty === 1)).slice(0, 3);
    const hard = shuffle(QUESTIONS.filter(q => q.difficulty === 2)).slice(0, 7);
    gameQuestions = [...easy, ...hard];
  } else {
    gameQuestions = shuffle(QUESTIONS).slice(0, 10);
  }


  const labels = {
    jackpot: "✦ JACKPOT RUSH",
    vault: "▣ THE VAULT",
    survival: "♥ SURVIVAL"
  };


  document.getElementById("modeLabel").textContent = labels[mode];
  document.getElementById("livesBox").classList.toggle("hidden", mode !== "survival");


  showScreen("gameScreen");
  displayQuestion();
}


// ======================================
// DISPLAY QUESTION
// ======================================


function displayQuestion() {
  if (questionIndex >= gameQuestions.length) {
    endGame();
    return;
  }


  answered = false;


  const question = gameQuestions[questionIndex];


  document.getElementById("questionNumber").textContent =
    `{gameQuestions.length}`;


  document.getElementById("gameCredits").textContent = credits;
  document.getElementById("gameStreak").textContent = streak;
  document.getElementById("gameLives").textContent =
    lives > 0 ? "♥ ".repeat(lives).trim() : "0";


  const percent = Math.round((questionIndex / gameQuestions.length) * 100);


  document.getElementById("progressBar").style.width = `${percent}%`;
  document.getElementById("progressPercent").textContent = `${percent}%`;


  document.getElementById("questionCategory").textContent = question.category;
  document.getElementById("questionText").textContent = question.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("nextButton").classList.add("hidden");


  const container = document.getElementById("answerOptions");
  container.innerHTML = "";


  const answerList = question.answers.map((answer, index) => ({
    text: answer,
    correct: index === question.correct
  }));


  const letters = ["A", "B", "C", "D"];


  shuffle(answerList).forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";


    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = letters[index];


    const text = document.createElement("span");
    text.textContent = answer.text;


    button.append(letter, text);
    button.onclick = () => chooseAnswer(button, answer.correct);


    container.appendChild(button);
  });
}


// ======================================
// ANSWER QUESTION
// ======================================


function chooseAnswer(button, isCorrect) {
  if (answered || gameFinished) return;


  answered = true;
  questionsAnswered++;


  const buttons = document.querySelectorAll(".answer-button");
  buttons.forEach(btn => btn.disabled = true);


  const feedback = document.getElementById("feedback");


  if (isCorrect) {
    correctAnswers++;
    streak++;
    bestStreak = Math.max(bestStreak, streak);


    let reward = 100;


    if (currentMode === "jackpot") {
      reward += (streak - 1) * 25;
    }


    if (currentMode === "vault") {
      reward = gameQuestions[questionIndex].difficulty === 2 ? 150 : 75;
    }


    credits += reward;
    button.classList.add("correct");
    feedback.textContent = `✓ CORRECT! +${reward} CREDITS`;
  } else {
    streak = 0;
    button.classList.add("wrong");


    const correctAnswer =
      gameQuestions[questionIndex].answers[
        gameQuestions[questionIndex].correct
      ];


    buttons.forEach(btn => {
      if (btn.textContent.trim().endsWith(correctAnswer)) {
        btn.classList.add("correct");
      }
    });


    feedback.textContent = "✕ INCORRECT. KEEP GOING.";


    if (currentMode === "survival") {
      lives--;
    }
  }


  document.getElementById("gameCredits").textContent = credits;
  document.getElementById("gameStreak").textContent = streak;
  document.getElementById("gameLives").textContent =
    lives > 0 ? "♥ ".repeat(lives).trim() : "0";


  const isLastQuestion = questionIndex === gameQuestions.length - 1;
  const survivalOver = currentMode === "survival" && lives <= 0;


  const nextButton = document.getElementById("nextButton");
  nextButton.textContent =
    isLastQuestion || survivalOver ? "VIEW RESULTS →" : "NEXT QUESTION →";


  nextButton.classList.remove("hidden");
}


// ======================================
// NEXT QUESTION
// ======================================


function nextQuestion() {
  if (!answered) return;


  if (currentMode === "survival" && lives <= 0) {
    endGame();
    return;
  }


  questionIndex++;


  if (questionIndex >= gameQuestions.length) {
    endGame();
    return;
  }


  displayQuestion();
}


// ======================================
// END GAME
// ======================================


function endGame() {
  if (gameFinished) return;


  gameFinished = true;


  savedGame.credits += credits;
  savedGame.games++;
  savedGame.streak = Math.max(savedGame.streak, bestStreak);


  localStorage.setItem("itnsGameStats", JSON.stringify(savedGame));


  const accuracy = questionsAnswered > 0
    ? Math.round((correctAnswers / questionsAnswered) * 100)
    : 0;


  document.getElementById("endTitle").textContent =
    currentMode === "survival" && lives <= 0 ? "GAME OVER" : "ROUND COMPLETE";


  document.getElementById("endMessage").textContent =
    "Your networking results are ready.";


  document.getElementById("finalCredits").textContent = credits;
  document.getElementById("finalCorrect").textContent =
    `{questionsAnswered}`;
  document.getElementById("finalStreak").textContent = bestStreak;
  document.getElementById("finalAccuracy").textContent = `${accuracy}%`;


  document.getElementById("playerName").value = "";
  document.getElementById("saveMessage").textContent = "";


  const saveButton = document.getElementById("saveButton");
  saveButton.disabled = false;
  saveButton.textContent = "SAVE TO CLASS LEADERBOARD →";


  showScreen("endScreen");
}


// ======================================
// SAVE SCORE TO SUPABASE
// ======================================


async function saveScore() {
  if (scoreSaved) return;


  const name = document.getElementById("playerName").value.trim();
  const message = document.getElementById("saveMessage");
  const button = document.getElementById("saveButton");


  if (!name) {
    message.textContent = "PLEASE ENTER A CLASSROOM NICKNAME.";
    return;
  }


  if (name.length > 18) {
    message.textContent = "NICKNAME MUST BE 18 CHARACTERS OR LESS.";
    return;
  }


  button.disabled = true;
  button.textContent = "UPLOADING SCORE...";
  message.textContent = "CONNECTING TO CLASS DATABASE...";


  const { error } = await supabaseClient
    .from("class_scores")
    .insert({
      player_name: name,
      score: credits
    });


  if (error) {
    console.error("Supabase error:", error);
    message.textContent = "COULD NOT SAVE. CHECK YOUR DATABASE SETUP.";
    button.disabled = false;
    button.textContent = "TRY AGAIN";
    return;
  }


  scoreSaved = true;
  message.textContent = "✓ SCORE UPLOADED TO CLASS LEADERBOARD!";
  button.textContent = "SCORE SAVED ✓";


  await renderLeaderboard();
}


// ======================================
// LOAD SHARED LEADERBOARD
// ======================================


async function renderLeaderboard() {
  const container = document.getElementById("leaderboardList");


  container.innerHTML =
    '<div class="empty-board">CONNECTING TO CLASS DATABASE...</div>';


  const { data, error } = await supabaseClient
    .from("class_scores")
    .select("player_name, score, created_at")
    .order("score", { ascending: false })
    .order("created_at", { ascending: true })
    .limit(10);


  if (error) {
    console.error("Leaderboard error:", error);
    container.innerHTML =
      '<div class="empty-board">DATABASE CONNECTION FAILED. CHECK YOUR SUPABASE SETTINGS.</div>';
    return;
  }


  container.innerHTML = "";


  if (!data || data.length === 0) {
    container.innerHTML =
      '<div class="empty-board">NO SCORES YET. BE THE FIRST PLAYER!</div>';
    return;
  }


  data.forEach((player, index) => {
    const row = document.createElement("div");
    row.className = "leaderboard-row";


    const rank = document.createElement("span");
    rank.className = "leaderboard-rank";
    rank.textContent = `#${index + 1}`;


    const name = document.createElement("span");
    name.className = "leaderboard-name";
    name.textContent = player.player_name;


    const score = document.createElement("span");
    score.className = "leaderboard-score";
    score.textContent = `${player.score.toLocaleString()} CR`;


    row.append(rank, name, score);
    container.appendChild(row);
  });
}


// ======================================
// RETURN HOME
// ======================================


function goHome() {
  updateHome();
  showScreen("homeScreen");
}


// ======================================
// INITIALIZE WEBSITE
// ======================================


updateHome();