function startListening(){

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

if(!SpeechRecognition){

alert("Speech Recognition is not supported in this browser.");

return;

}

const recognition = new SpeechRecognition();

recognition.lang = "en-IN";

recognition.start();

document.getElementById("status").innerHTML="🎤 Listening...";

recognition.onresult = function(event){

let command =
event.results[0][0].transcript.toLowerCase();

document.getElementById("status").innerHTML=
"You said : "+command;

// Navigation

if(command.includes("weather")){

window.location="/weather";

}

else if(command.includes("crop")){

window.location="/crop";

}

else if(command.includes("fertilizer")){

window.location="/fertilizer";

}

else if(command.includes("pest")){

window.location="/pest-report";

}

else if(command.includes("expense")){

window.location="/expenses";

}

else if(command.includes("market")){

window.location="/market";

}

else if(command.includes("profile")){

window.location="/profile";

}

else if(command.includes("setting")){

window.location="/settings";

}

else{

alert("Command not recognized.");

}

};

}