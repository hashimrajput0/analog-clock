const sec = document.querySelector(".sec");
const min = document.querySelector(".min");
const hour = document.querySelector(".hour");
const Sound = document.querySelector(".tick");
const soundbtn = document.querySelector(".soundbtn");
togglebtn = false;

soundbtn.addEventListener("click", () => {
    if (togglebtn == false) {
        togglebtn = true;
        soundbtn.classList.add("soundbtnACTIVE");
        soundbtn.classList.remove("soundbtnNOTACTIVE");
    } else if (togglebtn == true) {
        togglebtn = false;
        soundbtn.classList.add("soundbtnNOTACTIVE");
        soundbtn.classList.remove("soundbtnACTIVE");
    }
})


setInterval(() => {
    let date = new Date();
    h = date.getHours();
    m = date.getMinutes();
    s = date.getSeconds();
    let hourRotation = 30 * h + m / 2;
    let minRotation = 6 * m;
    let secRotation = 6 * s;
    sec.style.transform = `rotate(${secRotation}deg)`;
    min.style.transform = `rotate(${minRotation}deg)`;
    hour.style.transform = `rotate(${hourRotation}deg)`;
    if (togglebtn == true) {
        Sound.currentTime = 0;
        Sound.play();
    } else if (togglebtn == false) {
        Sound.pause();
    }

}, 1000);


