document.getElementById('cameraBtn').addEventListener('click', () => {
  document.getElementById('imageInput').click();
});

document.getElementById('imageInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const output = document.getElementById('output');
  output.innerHTML = '🔍 正在识别...';

  try {
    const { data: { text } } = await Tesseract.recognize(file, 'eng', {
      logger: m => console.log(m),
    });

    output.innerHTML = '';
    const lines = text.split('\n');

    lines.forEach(line => {
      if (line.trim() === '') {
        output.appendChild(document.createElement('br'));
        return;
      }

      const words = line.split(/(\s+)/);
      words.forEach(word => {
        if (/^\s*$/.test(word)) {
          output.appendChild(document.createTextNode(word));
        } else {
          const span = document.createElement('span');
          span.className = 'word';
          span.textContent = word;
          span.onclick = () => {
            if ('speechSynthesis' in window) {
              const utter = new SpeechSynthesisUtterance(word);
              utter.lang = 'en-US';
              utter.rate = 1.0;
              speechSynthesis.cancel();
              speechSynthesis.speak(utter);
            } else {
              alert('您的设备不支持语音朗读');
            }
          };
          output.appendChild(span);
        }
      });
      output.appendChild(document.createElement('br'));
    });
  } catch (err) {
    output.innerHTML = '❌ 识别失败，请重试';
    console.error(err);
  }
});