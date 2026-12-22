let songIndex=0;
let audioElement=new Audio('1.mp3')
let masterPlay=document.getElementById("masterPlay")
let masterPlayPath=document.getElementById("masterPlayPath");
let gif=document.getElementById("gif");
let progressbar=document.getElementById("progressbar");
let currentsongname=document.getElementById("currentsongname")
let songitems=Array.from(document.getElementsByClassName("songitem"));
let songs=[{songName:"Let Me Love You",artist:"",filePath:"1.mp3",coverPath:"cover1.svg"},
{songName:"Cielo",artist:"Huma-Huma",filePath:"2.mp3",coverPath:"cover2.svg"},
{songName:"Amazing",artist:"",filePath:"3.mp3",coverPath:"cover3.svg"},
{songName:"Different Heaven & EH!DE",artist:"",filePath:"4.mp3",coverPath:"cover4.svg"},
{songName:"Heroes Tonight",artist:"Janji, Johnning",filePath:"5.mp3",coverPath:"cover5.svg"},
{songName:"The Man",artist:"",filePath:"8.mp3",coverPath:"cover6.svg"}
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
let view="all";
let recent=[];
let speeds=[1,1.25,1.5,0.75];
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
let showRecent=document.getElementById("showRecent");
let emptyMsg=document.getElementById("emptyMsg");
let songCount=document.getElementById("songCount");
let addSongs=document.getElementById("addSongs");
let speedBtn=document.getElementById("speed");
let nowPlaying=document.getElementById("nowPlaying");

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
document.getElementById("npCover").src=song.coverPath;
document.getElementById("npName").innerText=song.songName;
document.getElementById("npArtist").innerText=song.artist;
document.getElementById("npNext").innerText=shuffle ? "Up next: shuffle is on" : "Up next: "+songs[(songIndex+1)%songs.length].songName;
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
let file=songs[i].filePath;
let matches=(songs[i].songName+" "+songs[i].artist).toLowerCase().includes(text);
if(view==="liked" && !liked.includes(file)) matches=false;
if(view==="recent" && !recent.includes(file)) matches=false;
element.hidden=!matches;
// in Recent the last played song comes first, the HTML order itself is not touched
element.style.order=view==="recent" ? recent.indexOf(file) : "";
if(!element.hidden) shown++;
})
emptyMsg.hidden=shown>0;
if(text) emptyMsg.innerText="No songs found";
else if(view==="liked") emptyMsg.innerText="No liked songs yet";
else if(view==="recent") emptyMsg.innerText="Nothing played yet";
else emptyMsg.innerText="No songs found";
}

const setView=(name,button)=>{
view=name;
[showAll,showLiked,showRecent].forEach((b)=>b.classList.toggle("active",b===button));
document.body.classList.remove("np-open");
nowPlaying.hidden=true;
filterSongs();
}

const playFromList=(index)=>{
if(index===songIndex){
masterPlay.click();
return;
}
songIndex=index;
audioElement.src=songs[index].filePath;
audioElement.play();
}

const localCover="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#282828"/><path d="M10 7v7.2a2.3 2.3 0 1 0 1.5 2.1V9.6l4-1v4.1a2.3 2.3 0 1 0 1.5 2.1V6z" fill="#b3b3b3"/></svg>');

// songs picked from the device play straight from the file, nothing is uploaded anywhere
const addLocalSong=(file)=>{
let song={songName:file.name.replace(/\.[^.]+$/,""),artist:"From your device",filePath:URL.createObjectURL(file),coverPath:localCover};
let index=songs.length;
let row=songitems[0].cloneNode(true);
row.classList.remove("active","playing");
row.hidden=false;
row.style.order="";
row.querySelector(".n").innerText=index+1;
row.querySelector("img").src=song.coverPath;
row.querySelector(".songName").innerText=song.songName;
row.querySelector(".artist").innerText=song.artist;
row.querySelector(".timestamp").innerText="";
row.querySelector(".likeBtn").classList.remove("liked");
row.addEventListener("click",(e)=>{
if(e.target.closest(".likeBtn")) toggleLike(index);
else playFromList(index);
})
let meta=new Audio(song.filePath);
meta.addEventListener("loadedmetadata",()=>{
row.querySelector(".timestamp").innerText=formatTime(meta.duration);
})
songs.push(song);
songitems.push(row);
document.querySelector(".songitemcontainer").appendChild(row);
}

audioElement.addEventListener("play",refresh);
audioElement.addEventListener("play",()=>{
let file=songs[songIndex].filePath;
recent=[file,...recent.filter((f)=>f!==file)].slice(0,20);
save("recent",recent);
if(view==="recent") filterSongs();
})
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
showAll.addEventListener("click",()=>setView("all",showAll));
showLiked.addEventListener("click",()=>setView("liked",showLiked));
showRecent.addEventListener("click",()=>setView("recent",showRecent));

document.getElementById("addSongsBtn").addEventListener("click",()=>addSongs.click());
addSongs.addEventListener("change",()=>{
Array.from(addSongs.files).forEach(addLocalSong);
addSongs.value="";
songCount.innerText=songs.length+" songs";
setView("all",showAll);
refresh();
})

speedBtn.addEventListener("click",()=>{
let rate=speeds[(speeds.indexOf(audioElement.defaultPlaybackRate)+1)%speeds.length];
// defaultPlaybackRate keeps the speed when the next song loads
audioElement.defaultPlaybackRate=rate;
audioElement.playbackRate=rate;
speedBtn.innerText=rate+"x";
})

document.getElementById("openNowPlaying").addEventListener("click",()=>{
nowPlaying.hidden=!nowPlaying.hidden;
document.body.classList.toggle("np-open",!nowPlaying.hidden);
})
document.getElementById("closeNowPlaying").addEventListener("click",()=>{
nowPlaying.hidden=true;
document.body.classList.remove("np-open");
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
recent=load("recent",[]);
shuffle=load("shuffle",false);
repeat=load("repeat","off");
songIndex=load("songIndex",0);
if(!songs[songIndex]) songIndex=0;
audioElement.src=songs[songIndex].filePath;
setVolume(load("volume",1));
refresh();
