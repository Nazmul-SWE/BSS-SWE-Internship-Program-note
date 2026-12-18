const title = document.getElementById("title");
const actionBtn = document.getElementById("actionBtn");
const resetBtn = document.getElementById("resetBtn");
const overlay = document.getElementById("overlay");

function startLoading() {
    overlay.classList.add("show");
    setTimeout(finishLoading, 2000);
}

function finishLoading() {
    overlay.classList.remove("show");
    title.classList.add("active");
}

// Reset button
function resetTitle() {
    title.classList.remove("active");
}


actionBtn.addEventListener("click", startLoading);
resetBtn.addEventListener("click", resetTitle);
