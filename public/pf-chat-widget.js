(function () {
  'use strict';
  if (window.__PF_CHAT_WIDGET_LOADED__) return;
  window.__PF_CHAT_WIDGET_LOADED__ = true;

  var CRM_HOST = 'https://perfectflow360.atplgroup.org';
  var SITE_ID = 'site_60e2e0410bfd72bc';

  var STORAGE_KEY_VISITOR = 'pf_chat_visitor_id';
  var STORAGE_KEY_CONV = 'pf_chat_conv_id';
  var STORAGE_KEY_PROFILE = 'pf_chat_profile';
  var SESSION_KEY = 'pf_chat_session_id';

  var visitorId = localStorage.getItem(STORAGE_KEY_VISITOR);
  if (!visitorId) {
    visitorId = 'vis_' + Math.random().toString(36).substring(2, 12) + Date.now().toString(36);
    localStorage.setItem(STORAGE_KEY_VISITOR, visitorId);
  }

  var sessionId = '';
  try {
    sessionId = sessionStorage.getItem(SESSION_KEY);
    if (!sessionId) {
      sessionId = 'sess_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
      sessionStorage.setItem(SESSION_KEY, sessionId);
    }
  } catch (e) {
    sessionId = 'sess_' + Math.random().toString(36).substring(2, 9);
  }

  var conversationId = localStorage.getItem(STORAGE_KEY_CONV) || '';
  var savedProfile = {};
  try { savedProfile = JSON.parse(localStorage.getItem(STORAGE_KEY_PROFILE) || '{}'); } catch (_) { }

  var isOpen = false;
  var socket = null;
  var unreadCount = 0;
  var currentCallSession = null;
  var peerConnection = null;
  var localStream = null;
  var remoteStream = null;
  var audioCtx = null;
  var ringtoneInterval = null;
  var callTimerInterval = null;
  var callDurationSeconds = 0;

  // ---- duplicate protection ----
  var seenIds = {};
  var lastSent = { text: '', at: 0 };
  var creatingConversation = null;

  var rtcConfig = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' }
    ]
  };

  // 1. Visitor tracking
  try {
    fetch(CRM_HOST + '/api/live-chat/public/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        siteId: SITE_ID, visitorId: visitorId, sessionId: sessionId,
        pageUrl: window.location.href, pageTitle: document.title, referrer: document.referrer || ''
      })
    }).catch(function () { });
  } catch (_) { }

  // 2. Socket.IO
  function initSocket() {
    if (typeof window.io === 'undefined') {
      var s = document.createElement('script');
      s.src = CRM_HOST + '/socket.io/socket.io.js';
      s.onload = setupSocketConnection;
      document.head.appendChild(s);
    } else {
      setupSocketConnection();
    }
  }

  function setupSocketConnection() {
    try {
      if (typeof window.io === 'undefined') return;
      socket = window.io(CRM_HOST, {
        auth: { isGuest: true, visitorId: visitorId, siteId: SITE_ID },
        transports: ['websocket', 'polling']
      });

      socket.on('connect', function () {
        if (conversationId) socket.emit('join_conversation', conversationId);
      });

      socket.on('new_chat_message', function (msg) {
        if (!msg || msg.conversationId !== conversationId) return;
        // FIX: our own visitor messages are already on screen -> never re-render the echo
        if (msg.senderType === 'visitor') { markSeen(msg); return; }
        if (isDuplicate(msg)) return;
        appendMessage(msg);
        if (!isOpen) { unreadCount++; updateBadge(); }
      });

      socket.on('chat_call_incoming', function (call) {
        if (call.conversationId === conversationId || call.visitorId === visitorId) {
          if (call.initiatedBy === 'agent') handleIncomingCall(call);
        }
      });

      var handleCallConnected = async function () {
        if (currentCallSession) {
          stopRingtone();
          updateCallStatus('Connected');
          startCallTimer();
          if (currentCallSession.initiatedBy === 'visitor') await createAndSendOffer();
        }
      };

      socket.on('chat_call_accepted', handleCallConnected);
      socket.on('chat_call_accept', handleCallConnected);
      socket.on('chat_call_status', function (data) {
        if (data && data.status === 'connected') handleCallConnected(data);
        else if (data && ['declined', 'missed', 'completed', 'failed'].includes(data.status)) terminateCall(false);
      });

      var onDeclined = function () {
        if (currentCallSession) {
          stopRingtone();
          alert('Support executive is currently unavailable or declined the call.');
          terminateCall(false);
        }
      };
      socket.on('chat_call_declined', onDeclined);
      socket.on('chat_call_decline', onDeclined);

      socket.on('chat_call_signal_peer', async function (data) {
        if (!peerConnection || !data.signal) return;
        try {
          if (data.signal.type === 'offer') {
            await peerConnection.setRemoteDescription(new RTCSessionDescription(data.signal));
            var answer = await peerConnection.createAnswer();
            await peerConnection.setLocalDescription(answer);
            socket.emit('chat_call_signal', {
              conversationId: conversationId,
              callId: currentCallSession ? currentCallSession.callId : data.callId,
              signal: answer
            });
          } else if (data.signal.type === 'answer') {
            await peerConnection.setRemoteDescription(new RTCSessionDescription(data.signal));
          }
        } catch (e) { }
      });

      socket.on('chat_call_ice_peer', async function (data) {
        if (peerConnection && data.candidate) {
          try { await peerConnection.addIceCandidate(new RTCIceCandidate(data.candidate)); } catch (_) { }
        }
      });

      socket.on('chat_call_ended', function () { terminateCall(false); });
    } catch (e) { }
  }

  // ---- ringtone ----
  function startRingtone() {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioCtx = new AudioCtx();
      var beep = function () {
        if (!audioCtx) return;
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(480, audioCtx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.7);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(); osc.stop(audioCtx.currentTime + 0.7);
      };
      beep();
      ringtoneInterval = setInterval(beep, 2000);
    } catch (_) { }
  }

  function stopRingtone() {
    if (ringtoneInterval) { clearInterval(ringtoneInterval); ringtoneInterval = null; }
    if (audioCtx) { audioCtx.close().catch(function () { }); audioCtx = null; }
  }

  // ---- conversation bootstrap (shared by chat + calls) ----
  async function ensureConversation() {
    if (conversationId) return true;
    if (creatingConversation) return creatingConversation;
    creatingConversation = (async function () {
      try {
        var res = await fetch(CRM_HOST + '/api/live-chat/public/initiate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            siteId: SITE_ID, visitorId: visitorId,
            name: savedProfile.name || 'Website Visitor',
            email: savedProfile.email || 'visitor@atplgroup.com',
            phone: savedProfile.phone || '',
            pageUrl: window.location.href
          })
        });
        var data = await res.json();
        if (data.success && data.conversation) {
          conversationId = data.conversation._id;
          localStorage.setItem(STORAGE_KEY_CONV, conversationId);
          if (socket) socket.emit('join_conversation', conversationId);
          return true;
        }
      } catch (e) { }
      return false;
    })();
    var ok = await creatingConversation;
    creatingConversation = null;
    return ok;
  }

  // ---- calls ----
  async function startVisitorCall(callType) {
    try {
      var ready = await ensureConversation();
      if (!ready) { alert('Could not start call. Please try again.'); return; }

      var isVideo = callType === 'video';
      var stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: isVideo });
      } catch (e) {
        alert('Could not access microphone/camera. Please grant permissions and try again.');
        return;
      }
      localStream = stream;

      var callRes = await fetch(CRM_HOST + '/api/live-chat/public/calls/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId: conversationId, visitorId: visitorId, callType: callType, initiatedBy: 'visitor' })
      });
      var callData = await callRes.json();
      if (callData.success && callData.callSession) {
        currentCallSession = callData.callSession;
        showActiveCallUI(currentCallSession, true);
        initializePeerConnection();
        startRingtone();
      } else {
        alert('Could not connect call. Our executives may be offline.');
        if (localStream) { localStream.getTracks().forEach(function (t) { t.stop(); }); localStream = null; }
      }
    } catch (err) {
      alert('Failed to connect call: ' + (err.message || 'Network error'));
    }
  }

  function handleIncomingCall(call) {
    currentCallSession = call;
    startRingtone();
    showIncomingCallModal(call);
  }

  function showIncomingCallModal(call) {
    var old = document.getElementById('pf-incoming-call-modal');
    if (old) old.remove();
    var modal = document.createElement('div');
    modal.id = 'pf-incoming-call-modal';
    modal.className = 'pf-call-card';
    modal.style.zIndex = '10000002';
    var isVideo = call.callType === 'video';
    modal.innerHTML =
      '<div class="pf-call-badge">Archery Technocrats</div>' +
      '<div class="pf-call-avatar-wrap"><span class="pf-ripple"></span><span class="pf-ripple r2"></span><div class="pf-call-avatar"><img src="' + AVATAR_IMG + '" alt=""></div></div>' +
      '<div class="pf-call-name">' + (call.agentName || 'Support Executive') + '</div>' +
      '<div class="pf-call-role">Archery Technocrats Support</div>' +
      '<div class="pf-call-sub">Incoming ' + (isVideo ? 'video' : 'voice') + ' call…</div>' +
      '<div class="pf-call-actions">' +
      '<div class="pf-call-act"><button class="pf-call-round red" id="pf-btn-decline-call" type="button" aria-label="Decline">' + ico('phoneoff', '#FFF', 26) + '</button><span>Decline</span></div>' +
      '<div class="pf-call-act"><button class="pf-call-round green" id="pf-btn-accept-call" type="button" aria-label="Accept">' + ico(isVideo ? 'video' : 'phone', '#FFF', 26) + '</button><span>Accept</span></div>' +
      '</div>';
    document.body.appendChild(modal);
    document.getElementById('pf-btn-decline-call').onclick = declineCall;
    document.getElementById('pf-btn-accept-call').onclick = acceptCall;
  }

  function hideIncomingCallModal() {
    stopRingtone();
    var modal = document.getElementById('pf-incoming-call-modal');
    if (modal) modal.remove();
  }

  function declineCall() {
    stopRingtone();
    hideIncomingCallModal();
    if (currentCallSession) {
      if (socket) socket.emit('chat_call_decline', { conversationId: conversationId, callId: currentCallSession.callId, reason: 'Visitor declined' });
      fetch(CRM_HOST + '/api/live-chat/public/calls/' + encodeURIComponent(currentCallSession.callId) + '/status', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'declined', failureReason: 'Visitor declined' })
      }).catch(function () { });
      currentCallSession = null;
    }
  }

  async function acceptCall() {
    stopRingtone();
    hideIncomingCallModal();
    if (!currentCallSession) return;
    var isVideo = currentCallSession.callType === 'video';
    try {
      localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: isVideo });
    } catch (err) {
      declineCall();
      alert('Could not access microphone/camera. Please grant permissions and try again.');
      return;
    }
    showActiveCallUI(currentCallSession, false);
    initializePeerConnection();
    if (socket) socket.emit('chat_call_accept', { conversationId: conversationId, callId: currentCallSession.callId });
    fetch(CRM_HOST + '/api/live-chat/public/calls/' + encodeURIComponent(currentCallSession.callId) + '/status', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'connected' })
    }).catch(function () { });
  }

  function initializePeerConnection() {
    peerConnection = new RTCPeerConnection(rtcConfig);
    if (localStream) localStream.getTracks().forEach(function (t) { peerConnection.addTrack(t, localStream); });

    peerConnection.ontrack = function (event) {
      remoteStream = event.streams[0];
      var a = document.getElementById('pf-remote-audio');
      if (a && remoteStream) a.srcObject = remoteStream;
      var v = document.getElementById('pf-remote-video');
      if (v && remoteStream) v.srcObject = remoteStream;
    };

    peerConnection.onicecandidate = function (event) {
      if (event.candidate && socket && currentCallSession) {
        socket.emit('chat_call_ice', { conversationId: conversationId, callId: currentCallSession.callId, candidate: event.candidate });
      }
    };
  }

  async function createAndSendOffer() {
    if (!peerConnection || !currentCallSession) return;
    try {
      var offer = await peerConnection.createOffer({ offerToReceiveAudio: true, offerToReceiveVideo: currentCallSession.callType === 'video' });
      await peerConnection.setLocalDescription(offer);
      if (socket) socket.emit('chat_call_signal', { conversationId: conversationId, callId: currentCallSession.callId, signal: offer });
    } catch (e) { }
  }

  function showActiveCallUI(call, isOutgoing) {
    var old = document.getElementById('pf-active-call-ui');
    if (old) old.remove();
    var isVideo = call.callType === 'video';
    var callUI = document.createElement('div');
    callUI.id = 'pf-active-call-ui';
    callUI.className = 'pf-call-card' + (isVideo ? ' video' : '');
    callUI.style.zIndex = '10000003';
    var avatar = '<div class="pf-call-avatar-wrap"><span class="pf-ripple"></span><span class="pf-ripple r2"></span><div class="pf-call-avatar"><img src="' + AVATAR_IMG + '" alt=""></div></div>';
    callUI.innerHTML =
      '<audio id="pf-remote-audio" autoplay></audio>' +
      '<div class="pf-call-badge">Archery Technocrats</div>' +
      (isVideo
        ? '<div class="pf-call-video-box">' + avatar + '<video id="pf-remote-video" class="remote" autoplay playsinline></video><video id="pf-local-video" class="local" autoplay playsinline muted></video></div>'
        : avatar) +
      '<div class="pf-call-name">' + (call.agentName || 'Archery Technocrats Support') + '</div>' +
      '<div class="pf-call-sub" id="pf-call-status-text">' + (isOutgoing ? 'Calling support executive…' : 'Connecting…') + '</div>' +
      '<div class="pf-call-actions">' +
      '<div class="pf-call-act"><button class="pf-call-round glass" id="pf-call-btn-mute" type="button" aria-label="Mute">' + ico('mic', '#FFF', 22) + '</button><span>Mute</span></div>' +
      '<div class="pf-call-act"><button class="pf-call-round red" id="pf-call-btn-end" type="button" aria-label="End call">' + ico('phoneoff', '#FFF', 26) + '</button><span>End</span></div>' +
      '</div>';
    document.body.appendChild(callUI);

    if (isVideo && localStream) {
      var lv = document.getElementById('pf-local-video');
      if (lv) lv.srcObject = localStream;
      var rv = document.getElementById('pf-remote-video');
      if (rv) rv.addEventListener('playing', function () {
        var w = callUI.querySelector('.pf-call-video-box .pf-call-avatar-wrap');
        if (w) w.style.display = 'none';
      });
    }

    var isMuted = false;
    document.getElementById('pf-call-btn-mute').onclick = function () {
      if (localStream) {
        var t = localStream.getAudioTracks()[0];
        if (t) {
          isMuted = !isMuted;
          t.enabled = !isMuted;
          this.innerHTML = ico(isMuted ? 'micoff' : 'mic', '#FFF', 22);
          this.nextElementSibling;
          var lbl = this.parentNode.querySelector('span');
          if (lbl) lbl.textContent = isMuted ? 'Unmute' : 'Mute';
        }
      }
    };
    document.getElementById('pf-call-btn-end').onclick = function () { terminateCall(true); };
  }

  function updateCallStatus(text) {
    var el = document.getElementById('pf-call-status-text');
    if (el) el.textContent = text;
  }

  function startCallTimer() {
    callDurationSeconds = 0;
    if (callTimerInterval) clearInterval(callTimerInterval);
    callTimerInterval = setInterval(function () {
      callDurationSeconds++;
      var m = Math.floor(callDurationSeconds / 60).toString().padStart(2, '0');
      var s = (callDurationSeconds % 60).toString().padStart(2, '0');
      updateCallStatus(m + ':' + s);
    }, 1000);
  }

  function terminateCall(notify) {
    stopRingtone();
    if (callTimerInterval) { clearInterval(callTimerInterval); callTimerInterval = null; }
    if (localStream) { localStream.getTracks().forEach(function (t) { t.stop(); }); localStream = null; }
    if (peerConnection) { peerConnection.close(); peerConnection = null; }
    var callUI = document.getElementById('pf-active-call-ui');
    if (callUI) callUI.remove();

    if (currentCallSession) {
      if (notify && socket) socket.emit('chat_call_end', { conversationId: conversationId, callId: currentCallSession.callId, duration: callDurationSeconds });
      fetch(CRM_HOST + '/api/live-chat/public/calls/' + encodeURIComponent(currentCallSession.callId) + '/status', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'completed', durationSeconds: callDurationSeconds })
      }).catch(function () { });
      currentCallSession = null;
    }
  }

  // 3. Styles (Archery Technocrats brand: pink #E85874, blue #39A3DD, dark gray #38474F)
  var fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Oswald:wght@400;500;700&display=swap';
  document.head.appendChild(fontLink);

  var style = document.createElement('style');
  style.innerHTML = [
    ':where(#pf-chat-root, #pf-chat-root *) { box-sizing: border-box; margin: 0; padding: 0; }',
    '#pf-chat-window { --pink:#E85874; --pink-d:#C4455D; --pink-l:#FDD7E0; --blue:#39A3DD; --blue-d:#2A7FAF; --blue-l:#D4EAF7; --dark:#38474F; --gray:#8A9BA5; --line:#E0E4E7; --bg:#F5F7F9; }',
    '#pf-chat-window, #pf-chat-launcher { font-family: "Open Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; line-height: 1.5; text-align: left; color: #38474F; }',
    ':where(#pf-chat-root) button, :where(#pf-chat-root) input { font-family: inherit; }',
    '#pf-chat-window { position: fixed; bottom: 88px; right: 20px; width: 400px; height: 900px; max-width: calc(100vw - 24px); max-height: calc(100vh - 108px); background: #FFF; border-radius: 28px; box-shadow: 0 24px 56px rgba(56,71,79,0.30), 0 4px 14px rgba(56,71,79,0.12); display: none; flex-direction: column; overflow: hidden; z-index: 9999999; }',
    '#pf-chat-window.open { display: flex; animation: pf-fade-slide 0.25s cubic-bezier(0.16,1,0.3,1) forwards; }',
    '@keyframes pf-fade-slide { from { opacity: 0; transform: translateY(18px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }',

    /* header */
    '.pf-header { position: relative; flex-shrink: 0; height: 116px; padding: 10px 14px; color: #FFF; overflow: hidden; background: linear-gradient(135deg, #39A3DD 0%, #2A7FAF 100%); }',
    '.pf-header::before { content: ""; position: absolute; right: -70px; top: -90px; width: 300px; height: 300px; border-radius: 50%; background: rgba(255,255,255,0.10); }',
    '.pf-header::after { content: ""; position: absolute; left: -60px; bottom: -110px; width: 260px; height: 260px; border-radius: 50%; background: rgba(42,127,175,0.55); }',
    '.pf-header-top { position: relative; z-index: 3; display: flex; align-items: flex-start; justify-content: space-between; padding-left: 90px; }',
    '.pf-header-right { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }',
    '.pf-icon-row { display: flex; gap: 6px; }',
    '.pf-icon-btn { width: 30px; height: 30px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,0.55); background: rgba(255,255,255,0.18); color: #FFF; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background .15s, transform .15s; }',
    '.pf-icon-btn:hover { background: #E85874; border-color: #E85874; transform: translateY(-1px); }',
    '.pf-back-btn { background: none; border: none; color: #FFF; font-size: 14px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px; padding: 4px 0; }',
    '.pf-online-pill { background: #FFF; color: #38474F; font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 20px; display: flex; align-items: center; gap: 7px; box-shadow: 0 2px 8px rgba(0,0,0,0.12); }',
    '.pf-status-dot { width: 8px; height: 8px; border-radius: 50%; background: #10B981; animation: pf-pulse 2s infinite; display: inline-block; }',
    '@keyframes pf-pulse { 0% { transform: scale(0.95); opacity: 0.8; } 50% { transform: scale(1.12); opacity: 1; } 100% { transform: scale(0.95); opacity: 0.8; } }',
    '.pf-robot { position: absolute; left: 12px; bottom: -4px; z-index: 2; height: 104px; width: auto; filter: drop-shadow(0 8px 14px rgba(0,0,0,0.22)); }',
    '.pf-header-text { position: absolute; z-index: 3; left: 104px; right: 12px; bottom: 9px; }',
    '.pf-h-small { font-family: "Oswald", "Open Sans", sans-serif; font-size: 13px; font-weight: 400; letter-spacing: .3px; opacity: 0.95; line-height: 1.2; }',
    '.pf-h-title { font-family: "Oswald", "Open Sans", sans-serif; font-size: 23px; font-weight: 700; line-height: 1.1; margin: 0 0 2px; text-transform: none; }',
    '.pf-h-sub { font-size: 11.5px; line-height: 1.3; opacity: 0.95; }',

    /* call pills */
    '.pf-call-row { display: flex; gap: 10px; padding: 10px 14px 4px; flex-shrink: 0; background: #FFF; }',
    '.pf-call-pill { flex: 1; border-radius: 14px; padding: 8px 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; font-family: "Oswald", "Open Sans", sans-serif; font-size: 15px; font-weight: 500; letter-spacing: .3px; transition: transform .15s, background .15s; border: 1.5px solid #F59FB5; background: #FDD7E0; color: #C4455D; }',
    '.pf-call-pill:hover { transform: translateY(-1px); background: #fbc5d2; }',
    '.pf-call-pill.video { border-color: #6BB9E5; background: #D4EAF7; color: #2A7FAF; }',
    '.pf-call-pill.video:hover { background: #c3e1f4; }',
    '.pf-call-pill svg { flex-shrink: 0; }',

    /* body */
    '.pf-body { flex: 1; min-height: 0; display: flex; padding: 0; background: #FFF; }',

    '.pf-chat { flex: 1; min-width: 0; display: flex; flex-direction: column; border: none; border-radius: 0; overflow: hidden; background: #FFF; }',
    '.pf-chat-head { display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-bottom: 1px solid #EEF1F3; flex-shrink: 0; }',
    '.pf-chat-head .pf-av { width: 36px; height: 36px; }',
    '.pf-chat-name { font-family: "Oswald", "Open Sans", sans-serif; font-size: 17px; font-weight: 500; color: #38474F; letter-spacing: .2px; }',
    '.pf-chat-tag { font-size: 12px; color: #8A9BA5; }',
    '.pf-chat-dots { margin-left: auto; color: #8A9BA5; font-size: 18px; letter-spacing: 1px; }',

    '.pf-messages { flex: 1; min-height: 0; overflow-y: auto; padding: 10px 10px 6px; display: flex; flex-direction: column; gap: 0; background: #FFF; }',
    '.pf-messages::-webkit-scrollbar { width: 6px; } .pf-messages::-webkit-scrollbar-thumb { background: #E0E4E7; border-radius: 3px; }',
    '.pf-row { display: flex; gap: 8px; align-items: flex-end; margin-top: 8px; width: 100%; }',
    '.pf-row.visitor { justify-content: flex-end; }',
    '.pf-col { display: flex; flex-direction: column; min-width: 0; max-width: 88%; }',
    '.pf-row.visitor .pf-col { align-items: flex-end; }',
    '.pf-av { width: 30px; height: 30px; border-radius: 50%; background: #D4EAF7; flex-shrink: 0; overflow: hidden; border: 1px solid #fff; box-shadow: 0 0 0 1px #D4EAF7; }',
    '.pf-av img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.pf-bubble { padding: 9px 13px; border-radius: 16px; font-size: 13.5px; line-height: 1.45; overflow-wrap: anywhere; white-space: pre-wrap; max-width: 100%; }',
    '.pf-row.agent .pf-bubble { background: #EAF4FB; color: #38474F; border-bottom-left-radius: 6px; }',
    '.pf-row.visitor .pf-bubble { background: #E85874; color: #FFF; border-bottom-right-radius: 6px; }',
    '.pf-time { font-size: 10.5px; color: #8A9BA5; margin: 2px 4px 0; display: flex; align-items: center; gap: 4px; }',
    '.pf-tick { color: #39A3DD; font-weight: 700; }',

    '.pf-quick { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 8px; white-space: normal; }',
    '.pf-quick-btn { display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 4px; background: #FFF; border: 1px solid #E0E4E7; border-radius: 12px; padding: 8px 3px; cursor: pointer; font-size: 10.5px; line-height: 1.2; text-align: center; font-weight: 600; color: #38474F; transition: transform .15s, border-color .15s, box-shadow .15s; }',
    '.pf-quick-btn:hover { transform: translateY(-1px); border-color: #39A3DD; box-shadow: 0 4px 12px rgba(57,163,221,0.15); }',
    '.pf-quick-btn .l { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; }',
    '.pf-quick-btn .ico { width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }',
    '.pf-quick-btn .arrow { display: none; }',

    '.pf-composer { display: flex; align-items: center; gap: 8px; margin: 6px 10px 10px; padding: 4px 5px 4px 10px; border: 1.5px solid #E0E4E7; border-radius: 28px; background: #FFF; flex-shrink: 0; }',
    '.pf-composer:focus-within { border-color: #39A3DD; box-shadow: 0 0 0 3px rgba(57,163,221,0.15); }',
    '.pf-emoji { background: none; border: none; font-size: 20px; cursor: pointer; color: #8A9BA5; line-height: 1; }',
    '.pf-composer input { flex: 1; min-width: 0; border: none; outline: none; font-size: 14px; color: #38474F; background: transparent; padding: 8px 2px; }',
    '.pf-composer input::placeholder { color: #8A9BA5; }',
    '.pf-send { width: 38px; height: 38px; border-radius: 50%; background: #E85874; border: none; color: #FFF; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: background .15s; }',
    '.pf-send:hover { background: #C4455D; }',

    /* call screens */
    ':where(.pf-call-card, .pf-call-card *) { box-sizing: border-box; margin: 0; padding: 0; }',
    '.pf-call-card { position: fixed; right: 20px; bottom: 88px; width: 400px; max-width: calc(100vw - 24px); border-radius: 28px; overflow: hidden; color: #FFF; font-family: "Open Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; background: linear-gradient(165deg, #39A3DD 0%, #2A7FAF 55%, #38474F 100%); box-shadow: 0 24px 56px rgba(56,71,79,0.38), 0 4px 14px rgba(56,71,79,0.15); display: flex; flex-direction: column; align-items: center; text-align: center; padding: 22px 22px 26px; animation: pf-fade-slide 0.25s cubic-bezier(0.16,1,0.3,1) forwards; }',
    '.pf-call-card::before { content: ""; position: absolute; right: -80px; top: -100px; width: 280px; height: 280px; border-radius: 50%; background: rgba(255,255,255,0.10); pointer-events: none; }',
    '.pf-call-badge { position: relative; z-index: 2; font-family: "Oswald", "Open Sans", sans-serif; font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase; background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.3); padding: 4px 14px; border-radius: 20px; }',
    '.pf-call-avatar-wrap { position: relative; z-index: 2; width: 112px; height: 112px; margin: 26px 0 18px; display: flex; align-items: center; justify-content: center; }',
    '.pf-ripple { position: absolute; inset: 0; border-radius: 50%; background: rgba(255,255,255,0.35); animation: pf-ripple 2s ease-out infinite; }',
    '.pf-ripple.r2 { animation-delay: 1s; }',
    '@keyframes pf-ripple { 0% { transform: scale(1); opacity: 0.55; } 100% { transform: scale(1.9); opacity: 0; } }',
    '.pf-call-avatar { position: relative; width: 112px; height: 112px; border-radius: 50%; background: #D4EAF7; border: 4px solid #FFF; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.25); }',
    '.pf-call-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.pf-call-name { position: relative; z-index: 2; font-family: "Oswald", "Open Sans", sans-serif; font-size: 26px; font-weight: 700; line-height: 1.15; }',
    '.pf-call-role { position: relative; z-index: 2; font-size: 12.5px; opacity: .85; margin-top: 3px; }',
    '.pf-call-sub { position: relative; z-index: 2; font-size: 15px; font-weight: 600; margin-top: 12px; color: #FFF; letter-spacing: .3px; }',
    '.pf-call-actions { position: relative; z-index: 2; display: flex; justify-content: center; gap: 56px; margin-top: 30px; }',
    '.pf-call-act { display: flex; flex-direction: column; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; }',
    '.pf-call-round { width: 62px; height: 62px; border-radius: 50%; border: none; cursor: pointer; color: #FFF; display: flex; align-items: center; justify-content: center; transition: transform .15s, filter .15s; box-shadow: 0 6px 18px rgba(0,0,0,0.28); }',
    '.pf-call-round:hover { transform: scale(1.08); filter: brightness(1.05); }',
    '.pf-call-round.red { background: #E85874; }',
    '.pf-call-round.green { background: #10B981; animation: pf-shake 1.4s ease-in-out infinite; }',
    '.pf-call-round.glass { background: rgba(255,255,255,0.22); border: 1.5px solid rgba(255,255,255,0.45); width: 54px; height: 54px; box-shadow: none; }',
    '@keyframes pf-shake { 0%, 60%, 100% { transform: rotate(0); } 10% { transform: rotate(-14deg); } 20% { transform: rotate(14deg); } 30% { transform: rotate(-10deg); } 40% { transform: rotate(10deg); } }',
    '.pf-call-video-box { position: relative; z-index: 2; width: calc(100% + 44px); margin: 14px -22px 0; height: 300px; background: #1f2d34; overflow: hidden; }',
    '.pf-call-video-box video.remote { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.pf-call-video-box video.local { position: absolute; right: 12px; bottom: 12px; width: 92px; height: 120px; object-fit: cover; border-radius: 14px; border: 2px solid #FFF; background: #000; box-shadow: 0 6px 16px rgba(0,0,0,0.35); }',
    '.pf-call-video-box .pf-call-avatar-wrap { position: absolute; inset: 0; margin: auto; width: 96px; height: 96px; }',
    '.pf-call-video-box .pf-call-avatar { width: 96px; height: 96px; }',
    '.pf-call-card.video .pf-call-name { margin-top: 14px; font-size: 22px; }',
    '.pf-call-card.video .pf-call-sub { margin-top: 6px; }',
    '.pf-call-card.video .pf-call-actions { margin-top: 20px; gap: 24px; }',
    /* launcher */
    '#pf-chat-launcher { position: fixed; bottom: 20px; right: 20px; width: 58px; height: 58px; border-radius: 50%; background: linear-gradient(135deg, #07172c 0%, #0071ba 100%); box-shadow: 0 8px 22px rgba(7,23,44,0.38); border: 2px solid #ffffff; cursor: pointer; display: flex; align-items: center; justify-content: center; color: #ffffff; padding: 0; overflow: hidden; z-index: 9999999; transition: transform 0.18s ease, box-shadow 0.18s ease; }',
    '#pf-chat-launcher:hover { transform: scale(1.06); box-shadow: 0 10px 26px rgba(0,113,186,0.38); }',
    '.pf-launcher-badge { position: absolute; top: -3px; right: -3px; background: #38474F; color: #FFF; font-size: 11px; font-weight: bold; width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid #FFF; }',

    '@media (max-width: 520px) { #pf-chat-window { right: 12px; left: 12px; width: auto; bottom: 88px; } .pf-h-title { font-size: 21px; } .pf-header-text { left: 96px; } .pf-robot { height: 96px; left: 8px; } }'
  ].join('\n');
  style.innerHTML += '#pf-launcher-icon{background:#fff;border-radius:50%}#pf-chat-launcher img{width:100%!important;height:100%!important;object-fit:cover!important;border-radius:50%}.pf-row.visitor .pf-bubble,.pf-send{background:#2A7FAF}.pf-send:hover{background:#38474F}.pf-icon-btn:hover{background:#2A7FAF;border-color:#FFF}.pf-call-round.red{background:#D93025}'; document.head.appendChild(style); 
  // 4. Markup
  var ROBOT_IMG = 'data:image/png;base64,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';
  var AVATAR_IMG = 'data:image/png;base64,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';
  var robotSvg = '<img class="pf-robot" src="' + ROBOT_IMG + '" alt="Archie">';
  var avatarSvg = '<img src="' + AVATAR_IMG + '" alt="">';

  function ico(name, color, size) {
    var s = size || 18, c = color || 'currentColor';
    var p = {
      chat: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
      cube: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
      phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
      video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4z"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
      cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
      tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.2"/>',
      scale: '<path d="M12 3v18M5 21h14M5 7h14"/><path d="M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z"/>',
      send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
      mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8"/>',
      micoff: '<path d="M1 1l22 22M9 9v2a3 3 0 0 0 5.1 2.1M15 9.3V5a3 3 0 0 0-5.9-.8M19 10v1a7 7 0 0 1-1.1 3.8M5 10v1a7 7 0 0 0 11.9 5M12 18v4M8 22h8"/>',
      phoneoff: '<path d="M10.7 13.3a16 16 0 0 1-2.6-3.4L9.4 8.6a2 2 0 0 0 .5-2.1c-.3-.9-.6-1.8-.7-2.8A2 2 0 0 0 7.2 2H4.1a2 2 0 0 0-2 2.2 19.8 19.8 0 0 0 3.1 8.6 19.5 19.5 0 0 0 2.5 3.1M17 12.8c.9.3 1.8.5 2.8.7a2 2 0 0 1 2.2 2v3a2 2 0 0 1-2.2 2c-3-.3-5.9-1.4-8.5-3.1M1 1l22 22"/>'
    }[name];
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0">' + p + '</svg>';
  }

  var container = document.createElement('div');
  container.id = 'pf-chat-root';

  var launcher = document.createElement('button');
  launcher.id = 'pf-chat-launcher';
  launcher.innerHTML = '<div id="pf-launcher-icon" style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;"><img src="/archie-avatar.webp" width="46" height="46" alt="Archie AI" style="width:46px;height:46px;object-fit:contain;display:block;" /></div>' +
    '<div id="pf-launcher-close" style="display:none; font-size:22px; font-weight:700; line-height:1; color:#ffffff;">✕</div>' +
    '<div class="pf-launcher-badge" id="pf-launcher-badge" style="display:none;">0</div>';

  var chatWindow = document.createElement('div');
  chatWindow.id = 'pf-chat-window';
  chatWindow.innerHTML =
    '<div class="pf-header">' +
    '<div class="pf-header-top">' +
    '<button class="pf-back-btn" id="pf-back">← Back</button>' +
    '<div class="pf-header-right">' +
    '<div class="pf-online-pill"><span class="pf-status-dot"></span>We\'re online</div>' +
    '<div class="pf-icon-row">' +
    '<button class="pf-icon-btn" id="pf-voice" type="button" title="Voice Call" aria-label="Voice Call">' + ico('phone', 'currentColor', 15) + '</button>' +
    '<button class="pf-icon-btn" id="pf-video" type="button" title="Video Call" aria-label="Video Call">' + ico('video', 'currentColor', 15) + '</button>' +
    '</div>' +
    '</div>' +
    '</div>' +
    robotSvg +
    '<div class="pf-header-text">' +
    '<div class="pf-h-small">Welcome to</div>' +
    '<div class="pf-h-title">Archery Technocrats</div>' +
    '<div class="pf-h-sub">We\'re here to help you. Ask us anything!</div>' +
    '</div>' +
    '</div>' +
    '<div class="pf-body">' +
    '<div class="pf-chat">' +
    '<div class="pf-chat-head">' +
    '<div class="pf-av">' + avatarSvg + '</div>' +
    '<div><div class="pf-chat-name">Archie – Customer Support Agent</div><div class="pf-chat-tag">Always here to help 🚀</div></div>' +
    '<div class="pf-chat-dots">•••</div>' +
    '</div>' +
    '<div class="pf-messages" id="pf-messages-list"></div>' +
    '<div class="pf-composer">' +
    '<button class="pf-emoji" id="pf-emoji" type="button" title="Emoji">☺</button>' +
    '<input type="text" id="pf-chat-input" placeholder="Type your message..." autocomplete="off" />' +
    '<button class="pf-send" id="pf-chat-send" type="button" aria-label="Send">' + ico('send', '#FFF', 18) + '</button>' +
    '</div>' +
    '</div>' +
    '</div>';

  container.appendChild(chatWindow);
  container.appendChild(launcher);

  function mountDOM() {
    if (document.body) document.body.appendChild(container);
    else setTimeout(mountDOM, 50);
  }
  mountDOM();

  var listEl = chatWindow.querySelector('#pf-messages-list');
  var chatInput = chatWindow.querySelector('#pf-chat-input');
  var launcherIcon = launcher.querySelector('#pf-launcher-icon');
  var launcherClose = launcher.querySelector('#pf-launcher-close');
  var badgeEl = launcher.querySelector('#pf-launcher-badge');

  function toggleWindow() {
    isOpen = !isOpen;
    if (isOpen) {
      chatWindow.classList.add('open');
      launcherIcon.style.display = 'none';
      launcherClose.style.display = 'block';
      unreadCount = 0; updateBadge(); scrollToBottom();
      setTimeout(function () { chatInput.focus(); }, 150);
    } else {
      chatWindow.classList.remove('open');
      launcherIcon.style.display = 'block';
      launcherClose.style.display = 'none';
    }
  }
  launcher.onclick = toggleWindow;
  chatWindow.querySelector('#pf-back').onclick = toggleWindow;

  chatWindow.querySelector('#pf-voice').onclick = function () { startVisitorCall('voice'); };
  chatWindow.querySelector('#pf-video').onclick = function () { startVisitorCall('video'); };

  var emojis = ['👍', '🙂', '🙏', '😊'];
  var emojiIdx = 0;
  chatWindow.querySelector('#pf-emoji').onclick = function () {
    chatInput.value += emojis[emojiIdx++ % emojis.length];
    chatInput.focus();
  };

  function submitChat() {
    var txt = (chatInput.value || '').trim();
    if (!txt) return;
    chatInput.value = '';
    sendMessage(txt);
  }
  chatWindow.querySelector('#pf-chat-send').onclick = submitChat;
  chatInput.onkeydown = function (e) {
    if (e.key === 'Enter') { e.preventDefault(); if (!e.repeat) submitChat(); }
  };

  // ---- messages ----
  function fmtTime(d) {
    var dt = d ? new Date(d) : new Date();
    if (isNaN(dt.getTime())) dt = new Date();
    return dt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }

  function msgId(m) { return m && (m._id || m.id || m.messageId); }
  function markSeen(m) { var id = msgId(m); if (id) seenIds[id] = 1; }
  function isDuplicate(m) {
    var id = msgId(m);
    if (!id) return false;
    if (seenIds[id]) return true;
    seenIds[id] = 1;
    return false;
  }

  function appendMessage(msg) {
    if (!listEl) return;
    var isVisitor = msg.senderType === 'visitor';
    var text = typeof msg.message === 'object' && msg.message ? (msg.message.text || JSON.stringify(msg.message)) : msg.message;

    var row = document.createElement('div');
    row.className = 'pf-row ' + (isVisitor ? 'visitor' : 'agent');

    if (!isVisitor) {
      var av = document.createElement('div');
      av.className = 'pf-av';
      av.innerHTML = avatarSvg;
      row.appendChild(av);
    }

    var col = document.createElement('div');
    col.className = 'pf-col';
    var b = document.createElement('div');
    b.className = 'pf-bubble';
    b.textContent = text;
    var t = document.createElement('div');
    t.className = 'pf-time';
    t.innerHTML = fmtTime(msg.createdAt || msg.timestamp) + (isVisitor ? ' <span class="pf-tick">✓✓</span>' : '');
    col.appendChild(b);
    col.appendChild(t);
    row.appendChild(col);

    listEl.appendChild(row);
    scrollToBottom();
  }

  function appendWelcome() {
    appendMessage({ senderType: 'agent', message: "Hi there! 👋\nI'm Archie, your customer support agent. How can I help you today?" });

    var quick = document.createElement('div');
    quick.className = 'pf-row agent';
    quick.id = 'pf-quick-row';
    var av = document.createElement('div');
    av.className = 'pf-av'; av.innerHTML = avatarSvg;
    quick.appendChild(av);
    var col = document.createElement('div');
    col.className = 'pf-col';
    col.style.width = 'calc(100% - 38px)'; col.style.maxWidth = 'calc(100% - 38px)';
    var bub = document.createElement('div');
    bub.className = 'pf-bubble';
    bub.textContent = 'Here are a few options you can choose from:';
    var q = document.createElement('div');
    q.className = 'pf-quick';
    [
      ['cube', '#39A3DD', 'Product Information', 'I would like more information about Archery Technocrats products and solutions'],
      ['phone', '#E85874', 'Talk to Sales', 'Connect me with an Archery Technocrats sales executive'],
      ['gear', '#2A7FAF', 'Technical Support', 'I need technical service / barcode scanner support'],
      ['cal', '#E85874', 'Request a Demo', 'I would like to request a demo for enterprise solutions']
    ].forEach(function (o) {
      var btn = document.createElement('div');
      btn.className = 'pf-quick-btn';
      btn.innerHTML = '<span class="l"><span class="ico">' + ico(o[0], o[1], 18) + '</span><span>' + o[2] + '</span></span><span class="arrow">›</span>';
      btn.onclick = function () { sendMessage(o[3]); };
      q.appendChild(btn);
    });
    bub.appendChild(q);
    col.appendChild(bub);
    quick.appendChild(col);
    listEl.appendChild(quick);
  }

  async function sendMessage(text) {
    if (!text) return;

    // FIX: block accidental double-fires of the same text
    var now = Date.now();
    if (text === lastSent.text && now - lastSent.at < 800) return;
    lastSent = { text: text, at: now };

    var ok = await ensureConversation();

    appendMessage({ senderType: 'visitor', message: text });

    if (!ok) return;
    try {
      var res = await fetch(CRM_HOST + '/api/live-chat/public/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId: conversationId, visitorId: visitorId, message: text })
      });
      var d = await res.json().catch(function () { return null; });
      if (d) markSeen(d.message || d.data || d);
    } catch (e) { }
  }

  function updateBadge() {
    if (badgeEl) {
      badgeEl.textContent = unreadCount;
      badgeEl.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
  }

  function scrollToBottom() {
    if (listEl) listEl.scrollTop = listEl.scrollHeight;
  }

  appendWelcome();
  initSocket();

  if (conversationId) {
    fetch(CRM_HOST + '/api/live-chat/public/messages?conversationId=' + encodeURIComponent(conversationId) + '&visitorId=' + encodeURIComponent(visitorId))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.success && d.messages && d.messages.length) {
          var q = document.getElementById('pf-quick-row');
          if (q) q.remove();
          d.messages.forEach(function (m) {
            if (!isDuplicate(m)) appendMessage(m);
          });
        }
      }).catch(function () { });
  }
})();
