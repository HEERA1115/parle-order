let orders = [];
window.startVoice = function(){
  document.getElementById('voiceText').innerText = "Kekuren... Sollunga... 👂";
  let rec = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  rec.lang = 'ta-IN';
  rec.start();
  rec.onresult = function(e){
    let text = e.results[0][0].transcript;
    document.getElementById('voiceText').innerText = "Nee Sonna: " + text;
    orders.push('T1 - ' + text);
    document.getElementById('kitchenOrders').innerText = orders.join(' , ');
    document.getElementById('status').innerText = "✅ " + text + " Kitchen ku Pochu!";
  }
}
