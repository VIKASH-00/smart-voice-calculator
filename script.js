let display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
  speak("Cleared");
}

function eraseLast() {
  display.value = display.value.slice(0, -1);
  speak("Deleted");
}

function calculate() {
  try {
    let result = eval(display.value);
    display.value = result;
    speak("Answer is " + result);
  } catch {
    speak("Invalid calculation");
  }
}

/* 🔊 Voice Output */
function speak(text) {
  let speech = new SpeechSynthesisUtterance(text);
  window.speechSynthesis.speak(speech);
}

/* 🎤 Voice Input */
function startVoice() {
  let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = function (event) {
    let voice = event.results[0][0].transcript.toLowerCase();
    handleVoiceCommand(voice);
  };
}

/* 🧠 Voice Commands Logic */
function handleVoiceCommand(command) {

  if (command.includes("clear")) {
    clearDisplay();
    return;
  }

  if (command.includes("erase") || command.includes("delete")) {
    eraseLast();
    return;
  }

  command = command
    .replace("plus", "+")
    .replace("minus", "-")
    .replace("multiply", "*")
    .replace("into", "*")
    .replace("divide", "/")
    .replace("by", "")
    .replace("equals", "");

  let words = {
    "zero": "0", "one": "1", "two": "2", "three": "3",
    "four": "4", "five": "5", "six": "6",
    "seven": "7", "eight": "8", "nine": "9"
  };

  for (let word in words) {
    command = command.replace(word, words[word]);
  }

  display.value += command;
}




