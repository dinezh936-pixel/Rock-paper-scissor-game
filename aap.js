let userscore = 0;
let botscore = 0;
let MyID;
const choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let usermove = document.querySelector("#usermove");
let computermove = document.querySelector("#computermove");
let userofscore = document.querySelector("#userofscore");
let botofscore = document.querySelector("#botofscore");
let newgamesection = document.querySelector(".newgamesection");
let newgamebtn = document.querySelector(".newgamebtn");
const newgame = () => {
  userscore = 0;
  userofscore.innerText = userscore;
  botscore = 0;
  botofscore.innerText = botscore;
  autostartgame();
  newgamesection.classList.add("hide");
};

const checkLevelWinner = () => {
  if (userscore === 10) {
    console.log("bot 1 win the level");
    msg.innerText = "🏆 BOT 1 WINS THE LEVEL! Game Over! 🏆";
    msg.style.backgroundColor = "gold";
    msg.style.color = "black";
    clearInterval(MyID);
    newgamesection.classList.remove("hide");
  } else if (botscore === 10) {
    console.log("bot 2 win the level");
    msg.innerText = "🤖 BOT 2 WINS THE LEVEL! Game Over! 🤖";
    msg.style.backgroundColor = "black";
    clearInterval(MyID);
    newgamesection.classList.remove("hide");
  }
};
const draw = () => {
  console.log("match is draw");
  msg.innerText = "The Match is Draw.Play Again !!";
  msg.style.backgroundColor = "purple";
  msg.style.color = "white";
};

const userscoreupdate = () => {
  userscore = userscore + 1;
  console.log(userscore);
  userofscore.innerText = userscore;
  checkLevelWinner();
};

const computerscoreupdate = () => {
  botscore = botscore + 1;
  console.log(botscore);
  botofscore.innerText = botscore;
  checkLevelWinner();
};
const showwinner = (userwin) => {
  if (userwin) {
    console.log("you win");
    msg.innerText = "Bot 1 Win !!!";
    msg.style.backgroundColor = "green";
    msg.style.color = "white";
    userscoreupdate();
  } else {
    console.log("you lose");
    msg.innerText = "Bot 2 Win !!";
    msg.style.backgroundColor = "red";
    msg.style.color = "white";
    computerscoreupdate();
  }
};

const autostartgame = () => {
  console.log("auto start hogya");

  MyID = setInterval(() => {
    msg.innerText = "OnGoing";
    computermove.style.border = "none";
    usermove.innerText = "Thinking.......🤔";
    usermove.style.border = "10px solid yellow";
    computermove.innerText = "Waiting....⏳";

    setTimeout(() => {
      const userchoice = genuserchoice();
      usermove.innerText = "Bot 1 Move : " + userchoice;
      usermove.style.border = "none";
      computermove.style.border = "10px solid yellow";
      computermove.innerText = "Thinking.......🤔";

      setTimeout(() => {
        computermove.style.border = "none";
        playgame(userchoice);
      }, 2000);
    }, 2000);
  }, 6000);
};

autostartgame();
const genuserchoice = () => {
  const options = ["🪨", "🧻", "✂️"];
  const randoomoptions = Math.floor(Math.random() * 3);
  return options[randoomoptions];
};

const genbotschoice = () => {
  const options = ["🪨", "🧻", "✂️"];
  const randomoptions = Math.floor(Math.random() * 3);
  return options[randomoptions];
};

const playgame = (userchoice) => {
  console.log("user-choice : ", userchoice);
  //generate compter choice

  const botschoice = genbotschoice();
  console.log("comp choice :", botschoice);
  computermove.innerText = "Bot 2 Move: " + botschoice;

  if (userchoice === botschoice) {
    //draw
    draw();
  } else {
    let userwin = true;
    if (userchoice === "🪨") {
      //scisoors, 🧻
      userwin = botschoice === "🧻" ? false : true;
    } else if (userchoice === "🧻") {
      // ✂️,🪨
      userwin = botschoice === "✂️" ? false : true;
    } else {
      //user->scisor
      //🧻 ,🪨
      userwin = botschoice === "🪨" ? false : true;
    }
    showwinner(userwin);
  }
};

newgamebtn.addEventListener("click", newgame);

// choices.forEach((choice) => {
//   console.log("choice");
//   choice.addEventListener("click", () => {
//     let userchoice = choice.getAttribute("Id");
//     console.log("choice was clicked", userchoice);
//     usermove.innerText = "User Move : " + userchoice;
//     playgame(userchoice);
//   });
// });
