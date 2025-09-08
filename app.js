const buttons = document.querySelectorAll(".drum");
const drumContainer = document.querySelector(".drum-kit")
const audios = document.querySelectorAll("audio")

function playAudio(keyCode){
    const button = [...buttons].find((a)=>a.dataset.key === keyCode.toString());
    const audio = [...audios].find((b)=>b.dataset.key === keyCode.toString());

    if(!audio){
        console.log("check audio:",keyCode);
        return
    }

    audio.currentTime=0;
    audio.play();

    if(button){
        button.classList.add("playing");
    }

}

function removeTransition(e){
    if(e.propertyName !== "transform"){
        console.log("removed");
        return
    }
    this.classList.remove("playing")
}




window.addEventListener("keydown", function(e){
    playAudio(e.keyCode);
})

drumContainer.addEventListener("click", function(e){
    if(e.target.classList.contains("drum")){
        const keyCode = e.target.dataset.key
        playAudio(keyCode);

    }
})


buttons.forEach(function (button) {
  button.addEventListener("transitionend", removeTransition);
});
