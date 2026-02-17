function updateClock(){
    const now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Greeting
    let greetingText;
    if(hours < 12){
        greetingText = "Good Morning 🌅";
    }
    else if(hours < 18){
        greetingText = "Good Afternoon ☀️";
    }
    else{
        greetingText = "Good Evening 🌙";
    }

    // Format numbers
    hours = hours < 10 ? "0"+hours : hours;
    minutes = minutes < 10 ? "0"+minutes : minutes;
    seconds = seconds < 10 ? "0"+seconds : seconds;

    document.getElementById("clock").innerText =
        `${hours}:${minutes}:${seconds}`;

    document.getElementById("greeting").innerText =
        greetingText;
}

setInterval(updateClock,1000);
updateClock();

function toggleMode(){
    document.body.classList.toggle("dark");
}
