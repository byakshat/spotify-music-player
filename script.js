let songIndex=0;
let audioElement=new Audio('1.mp3')
let masterPlay=document.getElementById("masterPlay")
let masterPlayPath=document.getElementById("masterPlayPath");
let gif=document.getElementById("gif");
let progressbar=document.getElementById("progressbar");
let currentsongname=document.getElementById("currentsongname")
let songitems=Array.from(document.getElementsByClassName("songitem"));
let songs=[{songName:"Let Me Love You",artist:"",filePath:"1.mp3",coverPath:"10.jpg"},
{songName:"Cielo",artist:"Huma-Huma",filePath:"2.mp3",coverPath:"9.jpg"},
{songName:"Amazing",artist:"",filePath:"3.mp3",coverPath:"8.jpg"},
{songName:"Different Heaven & EH!DE",artist:"",filePath:"4.mp3",coverPath:"7.jpg"},
{songName:"Heroes Tonight",artist:"Janji, Johnning",filePath:"5.mp3",coverPath:"6.jpg"},
{songName:"The Man",artist:"",filePath:"8.mp3",coverPath:"3.jpg"}
]
let playPath="M8 5v14l11-7z";
let pausePath="M7 5h4v14H7zM13 5h4v14h-4z";
let next=document.getElementById("next")
let previous=document.getElementById("previous")
const makeAllPlays=()=>{
Array.from(document.getElementsByClassName('songItemPlay'))
.forEach((element)=>{
let path=element.querySelector("path");
path.setAttribute("d",playPath);
})
}
Array.from(document.getElementsByClassName('songItemPlay'))
.forEach((element,index)=>{
element.addEventListener('click',()=>{
if(index===songIndex && !audioElement.paused){
audioElement.pause();
return;
}
if(index===songIndex && audioElement.currentTime>0){
audioElement.play();
return;
}
songIndex=index;
makeAllPlays();
let path=element.querySelector("path");
path.setAttribute("d",pausePath);
audioElement.src=songs[index].filePath;
audioElement.currentTime=0;
audioElement.play();
currentsongname.innerText=songs[songIndex].songName;
masterPlayPath.setAttribute("d",pausePath)
gif.style.opacity=1;

})
})
songitems.forEach((element,i)=>{
element.getElementsByTagName("img")[0].src=songs[i].coverPath;
element.getElementsByClassName("songName")[0].innerText=songs[i].songName
element.getElementsByClassName("artist")[0].innerText=songs[i].artist
})

masterPlay.addEventListener("click",()=>{
if(audioElement.paused){
audioElement.play();
masterPlayPath.setAttribute("d",pausePath);
gif.style.opacity=1;
Array.from(document.getElementsByClassName('songItemPlay'))[songIndex].querySelector("path").setAttribute("d",pausePath);
}
else{
audioElement.pause();
masterPlayPath.setAttribute(
"d",playPath);
gif.style.opacity=0;
makeAllPlays()
}
})
next.addEventListener("click", () => {

    if (shuffle) {
        let random = songIndex;
        while (random === songIndex) {
            random = Math.floor(Math.random() * songs.length);
        }
        songIndex = random;
    } else if (songIndex >= songs.length - 1) {
        songIndex = 0;
    } else {
        songIndex++;
    }

    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    currentsongname.innerText=songs[songIndex].songName

    masterPlayPath.setAttribute("d", pausePath);
    gif.style.opacity = 1;

    makeAllPlays();

    Array.from(document.getElementsByClassName('songItemPlay'))[songIndex]
        .querySelector("path")
        .setAttribute("d", pausePath);

});
previous.addEventListener("click", () => {

    if (songIndex <= 0) {
        songIndex = songs.length - 1;
    } else {
        songIndex--;
    }

    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    currentsongname.innerText=songs[songIndex].songName

    masterPlayPath.setAttribute("d", pausePath);
    gif.style.opacity = 1;

    makeAllPlays();

    Array.from(document.getElementsByClassName('songItemPlay'))[songIndex]
        .querySelector("path")
        .setAttribute("d", pausePath);

});
audioElement.addEventListener('timeupdate',()=>{
if(!audioElement.duration || seeking) return;
let progress=(audioElement.currentTime/audioElement.duration)*100;
progressbar.value=progress;
})
progressbar.addEventListener('change',()=>{
if(audioElement.duration) audioElement.currentTime=progressbar.value*audioElement.duration/100;
seeking=false;
})


// ---------- new features ----------

let shuffle=false;
let repeat="off";
let seeking=false;
let liked=[];
let onlyLiked=false;
let heroPlay=document.getElementById("heroPlay");
let heroPlayPath=document.getElementById("heroPlayPath");
let currentartist=document.getElementById("currentartist");
let currentCover=document.getElementById("currentCover");
let currentTime=document.getElementById("currentTime");
let totalTime=document.getElementById("totalTime");
let shuffleBtn=document.getElementById("shuffle");
let repeatBtn=document.getElementById("repeat");
let repeatOne=document.getElementById("repeatOne");
let muteBtn=document.getElementById("mute");
let volumeWaves=document.getElementById("volumeWaves");
let volumebar=document.getElementById("volumebar");
let likeCurrent=document.getElementById("likeCurrent");
let search=document.getElementById("search");
let showAll=document.getElementById("showAll");
let showLiked=document.getElementById("showLiked");
let emptyMsg=document.getElementById("emptyMsg");

// localStorage can be blocked (private mode), the player should still work then
const load=(key,fallback)=>{
try{
let value=JSON.parse(localStorage.getItem(key));
return value===null ? fallback : value;
}catch{
return fallback;
}
}
const save=(key,value)=>{
try{
localStorage.setItem(key,JSON.stringify(value));
}catch{}
}

const formatTime=(seconds)=>{
if(!Number.isFinite(seconds)) return "0:00";
let min=Math.floor(seconds/60);
let sec=Math.floor(seconds%60);
return min+":"+String(sec).padStart(2,"0");
}

// one place that makes the whole screen match what the audio is doing
const refresh=()=>{
let playing=!audioElement.paused;
let song=songs[songIndex];
makeAllPlays();
if(playing) Array.from(document.getElementsByClassName('songItemPlay'))[songIndex].querySelector("path").setAttribute("d",pausePath);
masterPlayPath.setAttribute("d",playing ? pausePath : playPath);
heroPlayPath.setAttribute("d",playing ? pausePath : playPath);
masterPlay.setAttribute("aria-label",playing ? "Pause" : "Play");
heroPlay.setAttribute("aria-label",playing ? "Pause" : "Play");
gif.style.opacity=playing ? 1 : 0;
currentsongname.innerText=song.songName;
currentartist.innerText=song.artist;
currentCover.src=song.coverPath;
document.title=playing ? song.songName : "Tempo - Music Player";
songitems.forEach((element,i)=>{
element.classList.toggle("active",i===songIndex);
element.classList.toggle("playing",i===songIndex && playing);
element.querySelector(".likeBtn").classList.toggle("liked",liked.includes(songs[i].filePath));
})
likeCurrent.classList.toggle("liked",liked.includes(song.filePath));
shuffleBtn.classList.toggle("on",shuffle);
repeatBtn.classList.toggle("on",repeat!=="off");
repeatBtn.setAttribute("aria-label","Repeat "+repeat);
repeatOne.hidden=repeat!=="one";
volumeWaves.style.display=audioElement.muted || audioElement.volume===0 ? "none" : "";
save("songIndex",songIndex);
}

const setVolume=(value)=>{
audioElement.volume=Math.min(1,Math.max(0,value));
audioElement.muted=false;
volumebar.value=audioElement.volume;
volumebar.style.setProperty("--fill",audioElement.volume*100+"%");
save("volume",audioElement.volume);
}

const toggleLike=(i)=>{
let file=songs[i].filePath;
liked=liked.includes(file) ? liked.filter((f)=>f!==file) : [...liked,file];
save("liked",liked);
refresh();
filterSongs();
}

const filterSongs=()=>{
let text=search.value.trim().toLowerCase();
let shown=0;
songitems.forEach((element,i)=>{
let matches=(songs[i].songName+" "+songs[i].artist).toLowerCase().includes(text);
element.hidden=!matches || (onlyLiked && !liked.includes(songs[i].filePath));
if(!element.hidden) shown++;
})
emptyMsg.hidden=shown>0;
emptyMsg.innerText=onlyLiked && !text ? "No liked songs yet" : "No songs found";
}

audioElement.addEventListener("play",refresh);
audioElement.addEventListener("pause",refresh);
audioElement.addEventListener("volumechange",refresh);
audioElement.addEventListener("emptied",()=>{
totalTime.innerText="0:00";
currentTime.innerText="0:00";
progressbar.value=0;
progressbar.style.setProperty("--fill","0%");
})
audioElement.addEventListener("loadedmetadata",()=>{
totalTime.innerText=formatTime(audioElement.duration);
})
audioElement.addEventListener("timeupdate",()=>{
if(seeking) return;
currentTime.innerText=formatTime(audioElement.currentTime);
progressbar.style.setProperty("--fill",progressbar.value+"%");
})
audioElement.addEventListener("ended",()=>{
if(repeat==="one"){
audioElement.currentTime=0;
audioElement.play();
}else if(repeat==="off" && !shuffle && songIndex===songs.length-1){
refresh();
}else{
next.click();
}
})

progressbar.addEventListener("input",()=>{
seeking=true;
progressbar.style.setProperty("--fill",progressbar.value+"%");
if(audioElement.duration) currentTime.innerText=formatTime(progressbar.value*audioElement.duration/100);
})

heroPlay.addEventListener("click",()=>masterPlay.click());

songitems.forEach((element,i)=>{
element.addEventListener("click",(e)=>{
if(!e.target.closest("button")) element.querySelector(".songItemPlay").click();
})
element.querySelector(".likeBtn").addEventListener("click",()=>toggleLike(i));
})
likeCurrent.addEventListener("click",()=>toggleLike(songIndex));

shuffleBtn.addEventListener("click",()=>{
shuffle=!shuffle;
save("shuffle",shuffle);
refresh();
})
repeatBtn.addEventListener("click",()=>{
repeat=repeat==="off" ? "all" : repeat==="all" ? "one" : "off";
save("repeat",repeat);
refresh();
})

muteBtn.addEventListener("click",()=>{
audioElement.muted=!audioElement.muted;
})
volumebar.addEventListener("input",()=>setVolume(Number(volumebar.value)));

search.addEventListener("input",filterSongs);
showAll.addEventListener("click",()=>{
onlyLiked=false;
showAll.classList.add("active");
showLiked.classList.remove("active");
filterSongs();
})
showLiked.addEventListener("click",()=>{
onlyLiked=true;
showLiked.classList.add("active");
showAll.classList.remove("active");
filterSongs();
})

document.addEventListener("keydown",(e)=>{
if(e.target===search || e.ctrlKey || e.metaKey || e.altKey) return;
let tag=e.target.tagName;
let key=e.key.toLowerCase();
// buttons and sliders already use space and arrow keys themselves
if(tag==="BUTTON" && (key===" " || key==="enter")) return;
if(tag==="INPUT" && key.startsWith("arrow")) return;
if(key===" "){
e.preventDefault();
masterPlay.click();
}
else if(key==="arrowright") audioElement.currentTime=Math.min(audioElement.duration || 0,audioElement.currentTime+5);
else if(key==="arrowleft") audioElement.currentTime=Math.max(0,audioElement.currentTime-5);
else if(key==="arrowup"){
e.preventDefault();
setVolume(audioElement.volume+0.1);
}
else if(key==="arrowdown"){
e.preventDefault();
setVolume(audioElement.volume-0.1);
}
else if(key==="n") next.click();
else if(key==="p") previous.click();
else if(key==="m") audioElement.muted=!audioElement.muted;
})

// start from what was saved last time
liked=load("liked",[]);
shuffle=load("shuffle",false);
repeat=load("repeat","off");
songIndex=load("songIndex",0);
if(!songs[songIndex]) songIndex=0;
audioElement.src=songs[songIndex].filePath;
setVolume(load("volume",1));
refresh();
