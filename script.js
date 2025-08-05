function checkScore() {
    let userScore = Number(document.getElementById("inputText").value);

    let scoreDisplay = document.getElementById("show");

    let Song = new Audio("audio/Turn-up.mp3")
    let Song2 = new Audio("audio/arising.mp3")
    let Song3 = new Audio("audio/wobe.mp3")
    let Song4 = new Audio("audio/-esu-pofo.mp3")
    let Song5 = new Audio("audio/Kizz-Daniel-Gods.mp3")
    let Song6 = new Audio("audio/dont dull.mp3")


    if (userScore >= 70 && userScore <= 100) {
        scoreDisplay.innerHTML = "A excellent";
        Song.play();
    } else if (userScore >= 60 && userScore < 70) {
        scoreDisplay.innerHTML = "B is your grade";
        Song2.play();
    } else if (userScore >= 50 && userScore < 60) {
        scoreDisplay.innerHTML = "C is your grade";
        Song3.play();
    } else if (userScore >= 45 && userScore < 50) {
        scoreDisplay.innerHTML = "D is your grade";
        Song4.play();
    } else if (userScore >= 40 && userScore < 45) {
        scoreDisplay.innerHTML = "E is your grade";
        Song5.play();
    } else if (userScore >= 0 && userScore < 40) {
        scoreDisplay.innerHTML = "F is your grade";
        Song6.play();
    } else {
        scoreDisplay.innerHTML = "INVALID INPUT";
    }
}