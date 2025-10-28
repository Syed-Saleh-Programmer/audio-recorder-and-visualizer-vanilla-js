const actionBtn = document.getElementById("action-btn");
const audioEl = document.getElementById("myaudio");

let recordingStatus = "idle";
let audioChunks = [];
let mediaRecorder;
let audioContext, analyser, dataArray, source, animationId;

function changeIcon() {
  if (recordingStatus == "idle") {
    actionBtn.innerHTML = `<i class="fa-solid fa-microphone"></i>`;
  } else if (recordingStatus == "recording") {
    actionBtn.innerHTML = `<i class="fa-solid fa-stop"></i>`;
  }
}

function updateStatus() {
  if (recordingStatus == "idle") {
    recordingStatus = "recording";
    actionBtn.style.backgroundColor = "black";
    actionBtn.style.color = "white";
    actionBtn.style.border = "2px solid white";
  } else if (recordingStatus == "recording") {
    recordingStatus = "idle";
    actionBtn.style.backgroundColor = "white";
    actionBtn.style.color = "black";
    actionBtn.style.border = "2px solid black";
  }
}

async function getStream() {
  try {
    let stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    return stream;
  } catch (error) {
    console.error("failed to get media stream.");
  }
}

function visualize() {
  const canvas = document.getElementById('visualizer');
  const canvasCtx = canvas.getContext('2d');

  analyser.fftSize = 2048;
  const bufferLength = analyser.fftSize;
  dataArray = new Uint8Array(bufferLength);

  function draw() {
    animationId = requestAnimationFrame(draw);
    analyser.getByteTimeDomainData(dataArray);

    canvasCtx.fillStyle = '#ee82ee';
    canvasCtx.fillRect(0, 0, canvas.width, canvas.height);

    canvasCtx.lineWidth = 2;
    canvasCtx.strokeStyle = '#000000ff';
    canvasCtx.beginPath();

    let sliceWidth = canvas.width / bufferLength;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
      let v = dataArray[i] / 128.0; // normalize
      let y = (v * canvas.height) / 2;

      if (i === 0) canvasCtx.moveTo(x, y);
      else canvasCtx.lineTo(x, y);

      x += sliceWidth;
    }

    canvasCtx.lineTo(canvas.width, canvas.height / 2);
    canvasCtx.stroke();
  }

  draw();
}

async function startRecording() {
  let audioStream = await getStream();

  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  analyser = audioContext.createAnalyser();
  source = audioContext.createMediaStreamSource(audioStream);
  source.connect(analyser);

  mediaRecorder = new window.MediaRecorder(audioStream);
  mediaRecorder.ondataavailable = (e) => audioChunks.push(e.data);
  mediaRecorder.start();
  visualize();
  updateStatus();
  mediaRecorder.onstop = saveAudio;
  changeIcon()
}
function stopRecording() {
    cancelAnimationFrame(animationId);
  if (mediaRecorder) {
    mediaRecorder.stop();
  }
  updateStatus();
  changeIcon()
}

function saveAudio() {
  const blob = new Blob(audioChunks, { type: "audio/webm" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "recorded_audio.webm";
  a.click();

  // Reset for next recording
  audioChunks = [];
}

// event listeners
actionBtn.addEventListener("click", (e) => {
  if (recordingStatus == "idle") {
    startRecording();
  } else if (recordingStatus == "recording") {
    stopRecording();
  }
});
