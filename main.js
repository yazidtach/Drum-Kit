const headerElm = document.querySelector('h1')

//reusable function to play audio and change the style while playing
function playSound(audioElm,keyElm){
     audioElm.currentTime = 0;
    audioElm.play()
        headerElm.classList.add('playing');
        keyElm.classList.add('playing');
        setTimeout(() => {
        headerElm.classList.remove('playing');
        keyElm.classList.remove('playing');
        }, 130); // 130 ms
}

//using the keys
window.addEventListener('keydown',(event)=>{
    const audioElm = document.querySelector(`audio[data-key="${event.keyCode}"]`);
    const keyElm = document.querySelector(`.key[data-key="${event.keyCode}"]`);
    console.log(keyElm);
    if(!window) return; //to stop the function in case the clicked button wasn't realted to an audio
    playSound(audioElm,keyElm)
})


//using the mouse by clicking 
const keyElm = document.querySelectorAll('.key')
keyElm.forEach(key=>{
key.addEventListener('click',()=>{
            const keyCode = key.getAttribute('data-key');
            const audioElm = document.querySelector(`audio[data-key="${keyCode}"]`);
        if(!audioElm) return
        playSound(audioElm,key)
    })    
})


