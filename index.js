const homeScoreEl = document.getElementById("home-score")
let homeScore = 0

function addOneHome() {
    homeScore += 1
    homeScoreEl.innerText = homeScore

}

function addTwoHome() {
    homeScore += 2
    homeScoreEl.innerText = homeScore
}

function addThreeHome() { 
    homeScore += 3
    homeScoreEl.innerText = homeScore
}

const guestScoreEl = document.getElementById("guest-score")
let guestScore = 0

function addOneGuest() {
    guestScore += 1
    guestScoreEl.innerText = guestScore
}

function addTwoGuest() {
    guestScore += 2
    guestScoreEl.innerText = guestScore
}

function addThreeGuest() {
    guestScore += 3
    guestScoreEl.innerText = guestScore
}