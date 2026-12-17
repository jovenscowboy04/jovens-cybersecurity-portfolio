(function () {
  const $ = (id) => document.getElementById(id);
  const fileInput = $('digital-photo-input');
  const preview = $('digital-upload-preview');
  const avatar = $('digital-avatar-image');
  const mouthLayer = $('digital-mouth-layer');
  const stage = $('digital-avatar-stage');
  const generateBtn = $('generate-digital-person');
  const status = $('digital-generation-status');
  const styleSelect = $('digital-style');
  const form = $('digital-question-form');
  const questionInput = $('digital-question');
  const conversation = $('digital-conversation');
  const talkBtn = $('digital-talk-btn');
  const listeningStatus = $('digital-listening-status');
  const speechToggle = $('digital-speech-toggle');
  const clearBtn = $('digital-clear-chat');
  const modeLabel = $('digital-avatar-mode');
  const stateBadge = $('digital-state-badge');
  const stateCopy = $('digital-state-copy');
  const liveStatus = $('digital-live-status');
  const connectionPill = $('digital-connection-pill');
  const voiceConversationBtn = $('digital-voice-conversation');
  const stopVoiceBtn = $('digital-stop-voice');
  const thinkingRow = $('digital-thinking-row');

  if (!fileInput || !preview || !avatar || !generateBtn || !stage) return;

  let uploadedDataUrl = null;
  let voiceEnabled = false;
  let isListening = false;
  let recognition = null;
  let handsFreeMode = false;
  let oneShotSpeech = false;
  let isSpeaking = false;
  let mouthTimer = null;
  let currentState = 'idle';
  const conversationMemory = [];

  const stateText = {
    idle: ['IDLE', 'Ready when you are. Start a voice conversation or type a message.'],
    listening: ['LISTENING', 'I’m listening. Ask your question naturally.'],
    thinking: ['THINKING', 'Working on your question…'],
    speaking: ['SPEAKING', 'Jovens AI is answering with the available English voice (British preferred).']
  };

  function setState(next) {
    currentState = next;
    stage.dataset.state = next;
    stage.classList.toggle('is-speaking', next === 'speaking');
    stage.classList.toggle('is-listening', next === 'listening');
    stage.classList.toggle('is-thinking', next === 'thinking');
    if (stateBadge) stateBadge.textContent = stateText[next]?.[0] || next.toUpperCase();
    if (stateCopy) stateCopy.textContent = stateText[next]?.[1] || '';
    if (liveStatus) {
      const strong = liveStatus.querySelector('strong');
      if (strong) strong.textContent = stateText[next]?.[0] || 'READY';
    }
  }

  function setStatus(message, type) {
    if (!status) return;
    status.textContent = message;
    status.className = 'digital-status' + (type ? ' ' + type : '');
  }

  function syncAvatarLayers(src) {
    if (mouthLayer) mouthLayer.src = src;
    document.querySelectorAll('.digital-message-avatar img, .digital-thinking-avatar img').forEach(img => { img.src = src; });
  }

  avatar.addEventListener('load', () => syncAvatarLayers(avatar.src));

  function addMessage(sender, text) {
    const el = document.createElement('div');
    el.className = 'digital-message ' + sender;
    if (sender === 'bot') {
      const avatarWrap = document.createElement('span');
      avatarWrap.className = 'digital-message-avatar';
      const img = document.createElement('img');
      img.src = avatar.src;
      img.alt = '';
      avatarWrap.appendChild(img);
      const body = document.createElement('div');
      const name = document.createElement('b');
      name.textContent = 'Jovens AI';
      const p = document.createElement('p');
      p.textContent = text;
      body.append(name, p);
      el.append(avatarWrap, body);
    } else {
      const body = document.createElement('div');
      const name = document.createElement('b');
      name.textContent = 'You';
      const p = document.createElement('p');
      p.textContent = text;
      body.append(name, p);
      el.appendChild(body);
    }
    conversation.appendChild(el);
    conversation.scrollTop = conversation.scrollHeight;
  }

  function getBritishVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const preferred = ['Microsoft Ryan', 'Microsoft Sonia', 'Microsoft Libby', 'Google UK English Male', 'Google UK English Female', 'Daniel', 'Serena'];
    for (const name of preferred) {
      const voice = voices.find(v => v.name.toLowerCase().includes(name.toLowerCase()));
      if (voice) return voice;
    }
    return voices.find(v => /^en-GB/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang)) || null;
  }

  function startMouthMotion() {
    stopMouthMotion();
    let phase = 0;
    mouthTimer = window.setInterval(() => {
      phase += 1;
      const open = 1 + (0.025 + Math.random() * 0.055) * (phase % 2 ? 1 : .55);
      if (mouthLayer) {
        mouthLayer.style.transform = `scaleY(${open.toFixed(3)}) translateY(${(Math.random() * 1.8).toFixed(1)}px)`;
        mouthLayer.style.opacity = '1';
      }
    }, 105);
  }

  function stopMouthMotion() {
    if (mouthTimer) window.clearInterval(mouthTimer);
    mouthTimer = null;
    if (mouthLayer) {
      mouthLayer.style.transform = 'scaleY(1)';
      mouthLayer.style.opacity = '0';
    }
  }

  function speak(text) {
    return new Promise(resolve => {
      if (!voiceEnabled || !('speechSynthesis' in window)) {
        setState('idle');
        resolve();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.96;
      utterance.pitch = 1.0;
      const voice = getBritishVoice();
      if (voice) utterance.voice = voice;
      utterance.onstart = () => {
        isSpeaking = true;
        setState('speaking');
        startMouthMotion();
        listeningStatus.textContent = 'Speaking…';
      };
      const finish = () => {
        isSpeaking = false;
        stopMouthMotion();
        setState('idle');
        listeningStatus.textContent = handsFreeMode ? 'Voice conversation active' : 'Ready';
        resolve();
      };
      utterance.onend = finish;
      utterance.onerror = finish;
      window.speechSynthesis.speak(utterance);
    });
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  async function compressForAi(dataUrl) {
    const img = await loadImage(dataUrl);
    const canvas = document.createElement('canvas');
    const size = 1024;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const scale = Math.max(size / img.width, size / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
    return canvas.toDataURL('image/jpeg', 0.88);
  }

  async function createLocalPreview(dataUrl) {
    const img = await loadImage(dataUrl);
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 768;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(384, 310, 80, 384, 384, 520);
    grad.addColorStop(0, '#17375a');
    grad.addColorStop(0.55, '#071526');
    grad.addColorStop(1, '#020812');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 768, 768);
    const scale = Math.max(650 / img.width, 650 / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    ctx.save();
    ctx.beginPath();
    ctx.arc(384, 375, 285, 0, Math.PI * 2);
    ctx.clip();
    ctx.filter = 'contrast(1.08) saturate(1.08)';
    ctx.drawImage(img, (768 - w) / 2, (720 - h) / 2, w, h);
    ctx.restore();
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 14;
    ctx.shadowColor = '#00e5ff';
    ctx.shadowBlur = 28;
    ctx.beginPath();
    ctx.arc(384, 375, 292, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255, 45, 104, .9)';
    ctx.fillRect(94, 650, 580, 4);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '700 24px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('DIGITAL PERSON • LOCAL PREVIEW', 384, 706);
    return canvas.toDataURL('image/png');
  }

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/i.test(file.type)) {
      setStatus('Please choose a JPG, PNG, or WEBP image.', 'error');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setStatus('Please choose an image smaller than 12 MB.', 'error');
      return;
    }
    try {
      uploadedDataUrl = await readFileAsDataUrl(file);
      preview.src = uploadedDataUrl;
      setStatus('Photo uploaded. Ready to generate your digital person.', 'success');
      document.querySelectorAll('.digital-process span')[0]?.classList.add('complete');
    } catch (err) {
      setStatus('That image could not be read. Please try another file.', 'error');
    }
  });

  generateBtn.addEventListener('click', async () => {
    if (!uploadedDataUrl) {setStatus('Choose a photo first.', 'error');fileInput.click();return;}
    generateBtn.disabled=true;
    try {const localPreview=await createLocalPreview(uploadedDataUrl);avatar.src=localPreview;syncAvatarLayers(localPreview);modeLabel.textContent='READY • LOCAL PREVIEW';setStatus('Local styled avatar created. The image stays in this browser; no AI image generator is connected.', 'success');document.querySelectorAll('.digital-process span')[1]?.classList.add('complete');}
    catch {setStatus('Could not create the preview. Try another photo.', 'error');}
    finally {generateBtn.disabled=false;}
  });
  function updateConnectionPill(){if(connectionPill)connectionPill.textContent='LOCAL KNOWLEDGE';}
  let pendingNavigation=null, answerLink=null;
  async function answerQuestion(question){
    const A=window.JovensAssistant;
    const r=await A.execute(A.interpret(question));
    pendingNavigation=r.action?.type==='navigate'?r.action.url:null;
    answerLink=r.url;
    return r.text;
  }
  async function submitQuestion(question, fromVoice) {
    const cleaned = (question || '').trim().slice(0,1000);
    if(/(?:password|api\s*key|card number)\s*[:=]/i.test(cleaned)){addMessage('bot','Please do not enter secrets.');questionInput.value='';return;}
    if (!cleaned) return;
    addMessage('user', cleaned);
    conversationMemory.push({ role: 'user', text: cleaned });
    questionInput.value = '';
    setState('thinking');
    listeningStatus.textContent = 'Thinking…';
    if (thinkingRow) thinkingRow.hidden = false;
    document.querySelectorAll('.digital-process span')[3]?.classList.add('complete');
    const answer = await answerQuestion(cleaned);
    if (thinkingRow) thinkingRow.hidden = true;
    addMessage('bot', answer);
    if(answerLink && window.JovensAssistant.safeLink(answerLink)){const link=document.createElement('a');link.href=answerLink;link.textContent='View related coursework ↗';link.className='jovens-source';conversation.lastElementChild.append(link);}
    if(pendingNavigation){const dest=pendingNavigation;pendingNavigation=null;window.JovensAssistant.navigate(dest);return;}
    conversationMemory.push({ role: 'model', text: answer });
    document.querySelectorAll('.digital-process span')[4]?.classList.add('complete');
    listeningStatus.textContent = 'Answer received';
    await speak(answer);
    if (handsFreeMode && !isListening) {
      window.setTimeout(() => startRecognition(true), 450);
    } else if (!isSpeaking) {
      setState('idle');
    }
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    submitQuestion(questionInput.value, false);
  });

  document.querySelectorAll('[data-prompt]').forEach(btn => {
    btn.addEventListener('click', () => submitQuestion(btn.dataset.prompt || '', false));
  });

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Recognition) {
    recognition = new Recognition();
    recognition.lang = 'en-GB';
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      isListening = true;
      setState('listening');
      talkBtn.classList.add('listening');
      listeningStatus.textContent = 'Listening…';
      document.querySelectorAll('.digital-process span')[2]?.classList.add('complete');
    };

    recognition.onresult = event => {
      let transcript = '';
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
        if (event.results[i].isFinal) finalTranscript += event.results[i][0].transcript;
      }
      questionInput.value = transcript.trim();
      if (finalTranscript.trim()) questionInput.dataset.finalVoice = finalTranscript.trim();
    };

    recognition.onend = () => {
      isListening = false;
      talkBtn.classList.remove('listening');
      const finalVoice = (questionInput.dataset.finalVoice || '').trim();
      delete questionInput.dataset.finalVoice;
      if ((handsFreeMode || oneShotSpeech) && finalVoice) {
        oneShotSpeech = false;
        submitQuestion(finalVoice, true);
      } else if (handsFreeMode && !isSpeaking) {
        listeningStatus.textContent = 'Listening again…';
        window.setTimeout(() => startRecognition(true), 650);
      } else {
        oneShotSpeech = false;
        setState('idle');
        listeningStatus.textContent = finalVoice ? 'Speech converted to text' : 'Ready';
      }
    };

    recognition.onerror = event => {
      isListening = false;
      talkBtn.classList.remove('listening');
      oneShotSpeech = false;
      if (event.error === 'not-allowed') {
        handsFreeMode = false;
        updateVoiceButtons();
        listeningStatus.textContent = 'Microphone permission denied';
      } else if (event.error === 'no-speech' && handsFreeMode) {
        listeningStatus.textContent = 'No speech detected. Listening again…';
        window.setTimeout(() => startRecognition(true), 700);
      } else {
        listeningStatus.textContent = 'Voice input unavailable';
      }
      setState('idle');
    };
  } else {
    talkBtn.disabled = true;
    talkBtn.title = 'Speech recognition is not supported in this browser';
    voiceConversationBtn.disabled = true;
    listeningStatus.textContent = 'Voice input works best in Chrome or Edge';
  }

  function startRecognition(handsFree) {
    if (!recognition || isListening || isSpeaking) return;
    if (handsFree) {handsFreeMode = true;voiceEnabled = true;speechToggle.classList.add('active');speechToggle.textContent='🔊 Spoken Replies On';}
    try { recognition.start(); } catch (_) {}
    updateVoiceButtons();
  }

  function stopRecognition() {
    handsFreeMode = false;
    oneShotSpeech = false;
    delete questionInput.dataset.finalVoice;
    if (recognition && isListening) {
      try { recognition.abort(); } catch (_) {}
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    isSpeaking = false;
    stopMouthMotion();
    setState('idle');
    listeningStatus.textContent = 'Voice conversation stopped';
    updateVoiceButtons();
  }

  function updateVoiceButtons() {
    if (voiceConversationBtn) {
      voiceConversationBtn.classList.toggle('active', handsFreeMode);
      voiceConversationBtn.textContent = handsFreeMode ? '🎙 Voice Conversation Active' : '🎙 Start Voice Conversation';
      voiceConversationBtn.disabled = !Recognition;
    }
    if (stopVoiceBtn) stopVoiceBtn.disabled = false;
  }

  talkBtn.addEventListener('click', () => {
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
    } else {
      oneShotSpeech = true;
      startRecognition(false);
    }
  });

  voiceConversationBtn.addEventListener('click', () => {
    if (handsFreeMode) stopRecognition();
    else startRecognition(true);
  });

  stopVoiceBtn.addEventListener('click', stopRecognition);

  speechToggle.addEventListener('click', () => {
    voiceEnabled = !voiceEnabled;
    speechToggle.classList.toggle('active', voiceEnabled);
    speechToggle.textContent = voiceEnabled ? '🔊 Spoken Replies On' : '🔇 Voice Off';
    if (!voiceEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      isSpeaking = false;
      stopMouthMotion();
      setState('idle');
    }
  });

  clearBtn.addEventListener('click', () => {
    conversation.innerHTML = '<div class="digital-message bot"><span class="digital-message-avatar"><img src="' + avatar.src + '" alt=""></span><div><b>Jovens AI</b><p>Conversation cleared. Ask me another question whenever you are ready.</p></div></div>';
    conversationMemory.length = 0;
    window.JovensAssistant.resetContext();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    stopMouthMotion();
    setState('idle');
    listeningStatus.textContent = 'Ready';
  });

  if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = getBritishVoice;
  syncAvatarLayers(avatar.src);
  updateConnectionPill();
  updateVoiceButtons();
  setState('idle');
})();
