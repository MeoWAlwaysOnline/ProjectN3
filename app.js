const clubName = "FC Dinamo";
let currentBudget = 50000000;
let league = "UPL (Ukrainian premier league)";
let finishedMatches = 501;
let priceTicket = 500;
// user interactions

// let managerName = prompt("Type your manager name");
// alert(`Greetings, ${managerName}`);

// Strings and numbers
console.log(clubName.toUpperCase());
let soldTickets = Math.random(30000, 40000) * (40000 - 30000) + 30000;
let soldTicketsFixed = soldTickets.toFixed(0);
console.log(soldTicketsFixed * priceTicket + " hrn");

// block 2
// variables (players)
let players = [
  // Goalkeepers
  { id: 1, fullname: "Heorhiy Bushchan", position: "Goalkeeper", age: 29, goals: 0, price: 2900000 },
  { id: 35, fullname: "Ruslan Neshcheret", position: "Goalkeeper", age: 22, goals: 0, price: 1500000 },
  { id: 51, fullname: "Valentyn Morhun", position: "Goalkeeper", age: 22, goals: 0, price: 300000 },

  // Defenders
  { id: 4, fullname: "Denys Popov", position: "Defender", age: 25, goals: 8, price: 3500000 },
  { id: 20, fullname: "Oleksandr Karavayev", position: "Defender", age: 31, goals: 10, price: 2000000 },
  { id: 24, fullname: "Oleksandr Tymchyk", position: "Defender", age: 27, goals: 4, price: 3000000 },
  { id: 44, fullname: "Vladyslav Dubinchak", position: "Defender", age: 25, goals: 1, price: 2500000 },
  { id: 2, fullname: "Kostiantyn Vivcharenko", position: "Defender", age: 21, goals: 3, price: 1800000 },
  { id: 25, fullname: "Maksym Dyachuk", position: "Defender", age: 20, goals: 1, price: 1500000 },
  { id: 40, fullname: "Kristian Bilovar", position: "Defender", age: 23, goals: 0, price: 800000 },
  { id: 18, fullname: "Navin Malysh", position: "Defender", age: 20, goals: 0, price: 300000 },

  // Midfielders
  { id: 29, fullname: "Vitaliy Buyalskyi", position: "Midfielder", age: 31, goals: 73, price: 6000000 },
  { id: 10, fullname: "Mykola Shaparenko", position: "Midfielder", age: 25, goals: 23, price: 9000000 },
  { id: 6, fullname: "Volodymyr Brazhko", position: "Midfielder", age: 22, goals: 8, price: 5000000 },
  { id: 76, fullname: "Oleksandr Pikhalyonok", position: "Midfielder", age: 27, goals: 2, price: 5000000 },
  { id: 15, fullname: "Valentyn Rubchynskyi", position: "Midfielder", age: 22, goals: 1, price: 1800000 },
  { id: 18, fullname: "Oleksandr Andriyevskyi", position: "Midfielder", age: 29, goals: 5, price: 1200000 },
  { id: 8, fullname: "Volodymyr Shepelyev", position: "Midfielder", age: 26, goals: 7, price: 1800000 },

  // Forwards / Wingers
  { id: 7, fullname: "Andriy Yarmolenko", position: "Winger", age: 34, goals: 145, price: 2000000 },
  { id: 11, fullname: "Vladyslav Vanat", position: "Forward", age: 22, goals: 26, price: 10000000 },
  { id: 91, fullname: "Nazar Voloshyn", position: "Winger", age: 20, goals: 10, price: 4000000 },
  { id: 39, fullname: "Eduardo Guerrero", position: "Forward", age: 24, goals: 1, price: 1800000 }
];
let hasManagerAccess = true;
// functions (logical operators if/else) - если что будем добавлять свое
function buyPlayer(id, fullname, position, age, goals, price) {
  if (currentBudget >= price && hasManagerAccess === true) {
    console.log("Player was successfully bought!");
    currentBudget = currentBudget - price;
    players.push({id: id, fullname: fullname, position: position, age: age, goals: goals, price: price});
  } else {
    console.log("Can't afford or manager didn't get rights!");
  }
};
function sellPlayer(fullname) {
  if (hasManagerAccess !== true) {
    console.log("Manager didn't get rights!");
    return;
  }
  let i = 0;
  for (let player of players) {
    if (fullname === player.fullname) {
      console.log("Player was successfully sold!");
      currentBudget = currentBudget + player.price;
      players.splice(i, 1);
      return;
    };
    i++;
  };
  console.log("Player wasn't found");
};
function showPlayers() {
  for (let player of players) {
    console.log(`Id: ${player.id}, fullname: ${player.fullname}, position: ${player.position}, goals ${player.goals}, age: ${player.age}, price: ${player.price}.`);
  }
};
function showBudget() {
  console.log(`Your current budget is ${currentBudget}`)
};
// construction switch
function showInfoPositions(position) {
  let description;
  let priceRatio;
  switch (position.toLowerCase()) {
    case "goalkeeper":
      description = "Protection of the goalpost, organizing the defense, and stopping opponent shots.";
      priceRatio = 1;
      break;
    case "defender":
      description = "Winning the ball back, blocking opposition attacks, and supporting team structure.";
      priceRatio = 1.25;
      break;
    case "midfielder":
      description = "Controlling the match tempo, linking defense to attack, and creating chances.";
      priceRatio = 1.5;
      break;
    case "winger":
      description = "Providing width, beating defenders one-on-one, and delivering crosses into the penalty box.";
      priceRatio = 1.65;
      break;
    case "forward":
      description = "Scoring goals, pressing enemy defenders, and finishing offensive plays.";
      priceRatio = 1.85;
      break;
  
    default:
      description = "Unknown position";
      priceRatio = 1;
      break;
  };
  console.log(`Description: ${description}`);
  console.log(`Price ratio: ${priceRatio}`);
};
// block 3
// show all players
showPlayers();
function players5Goals() {
for (let player of players) {
  if (player.goals > 5) {
    console.log(`${player.fullname} have more than 5 goals`);
  };
};
};
players5Goals();
// players that have more than 5 goals

// total goals
function totalGoals() {
let totalGoals = 0;
for (let player of players) {
  totalGoals = totalGoals + player.goals;
};
console.log(`Total goals: ${totalGoals}`);
};
totalGoals();
// find player by id
function findPlayerByID(id) {
  for (let player of players) {
    if (player.id === id) {
      console.log(`Id: ${player.id}, fullname: ${player.fullname}, position: ${player.position}, age: ${player.age}, price: ${player.price}.`);
      return;
    };
  };
  console.log("Player with this ID wasn't found.");
};

// block 4
// first task
let addGoal = (playerId) => {
  for (let player of players) {
    if (playerId === player.id) {
      console.log(`(${player.fullname} scored a goal!`);
      player.goals = player.goals + 1;
      return;
    };
  };
  console.log("Player wasn't found!");
};
// second task
function calculateBonus(id, bonusCallback) {
  for (let player of players) {
    if (player.id === id) {
      let bonus = bonusCallback(player);
      console.log(`Bonus for ${player.fullname}: ${bonus} hrn`);
      return;
    };
  };
  console.log("player wasn't found")
};

function playerBonus(player) {
  let r = 1.1;
  let oldPrice = player.price;
  player.price = Math.round(player.price * r);
  return Math.round(oldPrice * r - oldPrice);
};

function topPlayerBonus(player) {
  let r = 1.2;
  let oldPrice = player.price;
  player.price = Math.round(player.price * r);
  return Math.round(oldPrice * r - oldPrice);
};
// block 5
let club = {
  title: clubName,
  budget: currentBudget,
  players: players
};

function showClubInfo() {
  for (let key of Object.keys(club)) {
    if (key === "players") {
      console.log(`players: ${club.players.length}`);
    } else {
      console.log(`${key}: ${club[key]}`);
    };
  };
};

showClubInfo();


let [firstPlayer, secondPlayer] = players;
console.log(firstPlayer.fullname);
console.log(secondPlayer.fullname);