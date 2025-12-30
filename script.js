/* Countdown + Auto Redirect */
const newYear = new Date("January 1, 2026 00:00:00").getTime();

setInterval(()=>{
    const now = new Date().getTime();
    const diff = newYear - now;

    if(document.getElementById("d")){
        document.getElementById("d").innerText = Math.floor(diff/(1000*60*60*24));
        document.getElementById("h").innerText = Math.floor((diff/(1000*60*60))%24);
        document.getElementById("m").innerText = Math.floor((diff/(1000*60))%60);
        document.getElementById("s").innerText = Math.floor((diff/1000)%60);
    }

    if(diff <= 0){
        window.location.href = "page2.html";
    }
},1000);

/* Navigation */
function goPage(page){
    window.location.href = page;
}

/* Play Voice */
function playVoice(){
    document.getElementById("voice").play();
}
