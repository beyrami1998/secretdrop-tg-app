const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
if (tg) {
  tg.ready();
  tg.expand();
}

const I18N = {
  en: {
    tabInbox: "📥 Inbox",
    tabGroup: "👥 Group",
    tabSend: "💌 Drop",
    lblHeroTag: "1. SHARE → 2. GET SECRETS → 3. REVEAL WHO",
    lblHeroTitle: "Get honest confessions & crushes",
    lblHeroDesc: "Drop this link in your Story, Bio, or Group. Friends reply 100% anonymously!",
    btnCopyLink: "Copy",
    btnShareTelegram: "📲 Share to Story / Chats",
    btnCopyCaption: "📋 Copy Caption + Link",
    lblInboxTitle: "Secret Messages",
    btnRefreshInbox: "↻ Refresh",
    lblPackTitle: "🔥 5x Secret Hint Pack + VIP",
    lblPackDesc: "Unlock any 5 locked whispers or sender clues anytime",
    lblGroupTitle: "Play Together in Any Group!",
    lblGroupDesc: "Create a live poll & roast room, drop the link in your Telegram group, and guess who picked whom!",
    btnCreateGroup: "🚀 Create & Share Group Room",
    lblJoinRoom: "Have a Room Code?",
    btnJoinGroup: "Join",
    lblTarget: "Target:",
    btnSendGroupMsg: "🔥 Drop Anonymously",
    lblGroupFeed: "Live Group Feed",
    lblSendingToTag: "ANONYMOUS DROP",
    sendTargetHeading: "Send a secret message",
    lblSendSafe: "100% anonymous. Your name is hidden unless unlocked!",
    lblLockCheck: "🔒 Lock as Secret Whisper (receiver unlocks with Stars or Invite!)",
    btnSendAnon: "🚀 Send Anonymously",
    lblViralCta: "Now it's your turn — create your own secret link and see what friends say about you!",
    btnCreateOwnAfterSend: "✨ Get My Own Secret Link",
    lblStoryModalTitle: "Reply & Share Story Card",
    lblPickPrompt: "Pick a topic:",
    btnRandomPrompt: "🎲 Random Spicy Prompt",
    btnShareStoryLink: "📲 Share Q&A + My Link",
    lblStoreTitle: "⭐ Unlock More Secrets",
    btnSaveReply: "💾 Update Card",
    btnDownloadCard: "⬇️ Save Story Image"
  },
  fa: {
    tabInbox: "📥 پیام‌های من",
    tabGroup: "👥 گروهی",
    tabSend: "💌 ارسال ناشناس",
    lblHeroTag: "۱. لینک رو بذار ← ۲. پیام بگیر ← ۳. بفهم کیه!",
    lblHeroTitle: "اعتراف‌ها و حرف‌های رک رو بگیر",
    lblHeroDesc: "این لینک رو بذار استوری تلگرام، بیو یا گروه؛ دوستات ۱۰۰٪ ناشناس برات می‌فرستن!",
    btnCopyLink: "کپی",
    btnShareTelegram: "📲 اشتراک در استوری / چت",
    btnCopyCaption: "📋 کپی متن آماده + لینک",
    lblInboxTitle: "پیام‌های ناشناس",
    btnRefreshInbox: "↻ بروزرسانی",
    lblPackTitle: "🔥 بسته ۵ راهنما + نشان VIP",
    lblPackDesc: "باز کردن ۵ پیام قفل‌شده یا اسم فرستنده در هر زمان",
    lblGroupTitle: "توی هر گروهی دسته‌جمعی بازی کنید!",
    lblGroupDesc: "یه اتاق نظرسنجی و کل‌کل گروهی بساز، لینکش رو بنداز توی گروه تلگرام و حدس بزنید کی به کی رأی داده!",
    btnCreateGroup: "🚀 ساخت و اشتراک اتاق گروهی",
    lblJoinRoom: "کد اتاق داری؟",
    btnJoinGroup: "ورود به اتاق",
    lblTarget: "مخاطب:",
    btnSendGroupMsg: "🔥 ارسال ناشناس به گروه",
    lblGroupFeed: "فید زنده گروه",
    lblSendingToTag: "پیام ناشناس",
    sendTargetHeading: "یه پیام ناشناس بفرست",
    lblSendSafe: "کاملاً ناشناس! اسمت مخفیه مگر اینکه قفل راهنما باز بشه.",
    lblLockCheck: "🔒 قفلش کن (طرف مقابل برای خوندنش باید Stars بده یا دوست دعوت کنه!)",
    btnSendAnon: "🚀 ارسال ناشناس",
    lblViralCta: "حالا نوبت توئه — لینک خودت رو بساز و ببین بقیه پشت سرت چی می‌گن!",
    btnCreateOwnAfterSend: "✨ ساخت لینک ناشناس خودم",
    lblStoryModalTitle: "پاسخ و ساخت کارت استوری",
    lblPickPrompt: "موضوع پیام:",
    btnRandomPrompt: "🎲 سوال جنجالی شانسی",
    btnShareStoryLink: "📲 اشتراک جواب + لینک من",
    lblStoreTitle: "⭐ باز کردن رازهای بیشتر",
    btnSaveReply: "💾 آپدیت کارت",
    btnDownloadCard: "⬇️ ذخیره عکس استوری"
  }
};

const SPICY_PROMPTS = {
  en: [
    "🔥 What's my biggest red flag?",
    "💘 Be honest: crush or just friend?",
    "🤫 Tell me a secret you never told anyone",
    "💭 My honest first impression of you?",
    "😈 Rate my vibe 1–10 and explain why",
    "👀 Something you've always wanted to ask me"
  ],
  fa: [
    "🔥 بزرگ‌ترین ردفلاگ من چیه؟",
    "💘 روراست بگو: کراش داری یا فقط دوست؟",
    "🤫 یه راز که تا حالا به هیچکس نگفتی...",
    "💭 اولین حسی که از من گرفتی چی بود؟",
    "😈 از ۱ تا ۱۰ چند بهم میدی و چرا؟",
    "👀 چیزی که همیشه می‌خواستی ازم بپرسی ولی روت نشد"
  ]
};

const state = {
  lang: "en",
  config: { botUsername: "SecretDropArenaBot", appShortName: "drop", starsEnabled: false },
  user: { userId: "", name: "Player", username: "" },
  profile: { freeHints: 1, vip: false, referrals: 0 },
  inbox: [],
  sendTargetId: "",
  sendPrompt: "🔥 Roast me honestly",
  spicyIdx: 0,
  groupMode: "roast",
  activeRoom: null,
  groupPollTimer: null,
  activeStoryMsg: null
};

function $(id) {
  return document.getElementById(id);
}

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2400);
}

async function api(path, method = "GET", body = null) {
  const opts = { method, headers: {} };
  if (body) {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(body);
  }
  const resp = await fetch(path, opts);
  const data = await resp.json();
  if (!resp.ok) throw new Error(data.error || "Request failed");
  return data;
}

function initUserIdentity() {
  const tgUser = tg && tg.initDataUnsafe ? tg.initDataUnsafe.user : null;
  if (tgUser && tgUser.id) {
    state.user = {
      userId: String(tgUser.id),
      name: [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ") || "Player",
      username: tgUser.username || ""
    };
  } else {
    let savedId = localStorage.getItem("secretdrop_uid");
    if (!savedId) {
      savedId = "web_" + Math.random().toString(36).slice(2, 8);
      localStorage.setItem("secretdrop_uid", savedId);
    }
    state.user = { userId: savedId, name: "Guest", username: "" };
  }
  $("userBadge").textContent = state.user.username ? `@${state.user.username}` : state.user.name;
}

function parseStartParam() {
  const params = new URLSearchParams(window.location.search);
  const rawStart =
    (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) ||
    params.get("startapp") ||
    "";

  if (rawStart.startsWith("u_")) return { type: "user", id: rawStart.slice(2) };
  if (rawStart.startsWith("g_")) return { type: "group", id: rawStart.slice(2).toUpperCase() };
  if (params.get("to")) return { type: "user", id: params.get("to") };
  if (params.get("room")) return { type: "group", id: params.get("room").toUpperCase() };
  return null;
}

function buildShareUrl(paramValue) {
  if (tg && state.config.botUsername && state.config.botUsername !== "YourBotUsername") {
    return `https://t.me/${state.config.botUsername}/${state.config.appShortName}?startapp=${encodeURIComponent(paramValue)}`;
  }
  const u = new URL(window.location.href);
  u.search = `?startapp=${encodeURIComponent(paramValue)}`;
  return u.toString();
}

function openTelegramShare(url, text) {
  const shareLink = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  if (tg && tg.openTelegramLink) tg.openTelegramLink(shareLink);
  else window.open(shareLink, "_blank");
}

function applyLang(lang) {
  state.lang = lang;
  document.body.classList.toggle("rtl", lang === "fa");
  $("langToggle").textContent = lang === "fa" ? "EN" : "فا";
  const dict = I18N[lang];
  for (const [id, text] of Object.entries(dict)) {
    const el = $(id);
    if (el) el.textContent = text;
  }
  const refs = state.profile?.referrals || 0;
  if ($("btnInviteFreeClue")) {
    $("btnInviteFreeClue").innerHTML =
      lang === "fa"
        ? `🎁 دعوت ۱ دوست = ۱ راهنمای رایگان 🔍 (<span id="referralCount">${refs}</span> دعوت)`
        : `🎁 Invite 1 Friend = +1 Free Clue 🔍 (<span id="referralCount">${refs}</span> invited)`;
  }
  if ($("sendMsgInput")) {
    $("sendMsgInput").placeholder =
      lang === "fa" ? "یه حرف راست، جنجالی یا خنده‌دار بنویس..." : "Write something honest, spicy, or funny...";
  }
  if ($("replyInput")) {
    $("replyInput").placeholder =
      lang === "fa" ? "جوابت برای کارت استوری رو بنویس..." : "Write your reply for the card...";
  }
  if ($("newGroupTitle")) {
    $("newGroupTitle").placeholder =
      lang === "fa" ? "اسم اتاق (مثلاً دورهمی شبانه)" : "Room name (e.g. Friday Night Roast)";
  }
  if ($("groupMsgInput")) {
    $("groupMsgInput").placeholder =
      lang === "fa" ? "یه اعتراف یا کل‌کل ناشناس توی گروه بنداز..." : "Drop an anonymous roast, truth, or secret to the group...";
  }
  if (state.inbox) renderInbox();
}

function switchTab(tab) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  $("viewInbox").classList.toggle("active", tab === "inbox");
  $("viewGroup").classList.toggle("active", tab === "group");
  $("viewSend").classList.toggle("active", tab === "send");

  clearInterval(state.groupPollTimer);
  if (tab === "group" && state.activeRoom) {
    state.groupPollTimer = setInterval(refreshGroupState, 4000);
  }
}

function formatTimeAgo(ts) {
  const mins = Math.max(1, Math.floor((Date.now() - ts) / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderInbox() {
  $("freeHintsCount").textContent = state.profile.freeHints ?? 0;
  const baseHandle = state.user.username ? `@${state.user.username}` : state.user.name;
  $("userBadge").textContent = state.profile.vip ? `👑 ${baseHandle} • VIP` : baseHandle;
  const list = $("inboxList");
  if (!state.inbox.length) {
    const emptyMsg =
      state.lang === "fa"
        ? "هنوز پیام ناشناسی نداری! دکمه «کپی متن آماده + لینک» بالا رو بزن و توی استوری یا گروه بذار!"
        : 'No secret messages yet. Tap "Copy Caption + Link" above and drop it in your Story or Group!';
    list.innerHTML = `<div class="msg-card"><p class="muted" style="margin:0">${emptyMsg}</p></div>`;
    return;
  }
  const isFa = state.lang === "fa";
  list.innerHTML = state.inbox
    .map((m) => {
      const hintHtml = m.hint ? `<div class="msg-hint">🔍 ${escapeHtml(m.hint)}</div>` : "";
      const expiryHtml = m.locked
        ? `<div class="expiry-tag">${isFa ? "⏳ تا ۲۴ ساعت دیگه پاک میشه — قبل از حذف بازش کن!" : "⏳ Expires in 23h 45m — Unlock before it disappears!"}</div>`
        : "";
      const bodyHtml = m.locked
        ? `<div class="locked-blur">${escapeHtml(m.text)}</div>`
        : `<p class="msg-text">${escapeHtml(m.text)}</p>`;
      const freeBtn =
        (m.locked || !m.hint) && state.profile.freeHints > 0
          ? `<button class="btn-secondary" onclick="unlockHintFree('${m.id}')">${isFa ? `🔓 راهنمای رایگان (${state.profile.freeHints})` : `🔓 Free Hint (${state.profile.freeHints})`}</button>`
          : "";

      let starsBtn = "";
      if (m.locked) {
        starsBtn = `<button class="btn-stars" onclick="buyHint('${m.id}', 'unlock_whisper')">${isFa ? "🔓 باز کردن پیام 10 ⭐" : "🔓 Unlock Secret 10 ⭐"}</button>`;
      } else if ((m.unlockedLevel || 0) === 0) {
        starsBtn = `<button class="btn-stars" onclick="buyHint('${m.id}', 'hint_basic')">${isFa ? "🔍 سرنخ فرستنده 5 ⭐" : "🔍 Clue 5 ⭐"}</button>`;
      } else if ((m.unlockedLevel || 0) === 1) {
        starsBtn = `<button class="btn-stars" onclick="buyHint('${m.id}', 'hint_full')">${isFa ? "🕵️ افشای کامل 25 ⭐" : "🕵️ Full Reveal 25 ⭐"}</button>`;
      }

      const storyBtn = !m.locked
        ? `<button class="btn-primary" onclick="openStoryModal('${m.id}')">${isFa ? "📸 پاسخ و استوری" : "📸 Reply & Story"}</button>`
        : "";

      return `
        <div class="msg-card ${m.locked ? "locked-card" : ""}">
          <div class="msg-meta"><span>${escapeHtml(m.prompt)}</span><span>${formatTimeAgo(m.createdAt)}</span></div>
          ${expiryHtml}
          ${bodyHtml}
          ${hintHtml}
          <div class="msg-actions">
            ${freeBtn}
            ${starsBtn}
            ${storyBtn}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderGroupRoom() {
  const room = state.activeRoom;
  if (!room) {
    $("groupLobby").classList.remove("hidden");
    $("groupActive").classList.add("hidden");
    return;
  }
  $("groupLobby").classList.add("hidden");
  $("groupActive").classList.remove("hidden");
  $("activeRoomCode").textContent = room.roomId;
  $("activeRoomTitle").textContent = room.title;
  $("activeRoomMembers").textContent = `${room.members.length} members in room`;

  // Render Group Poll
  $("groupPollQuestion").textContent = room.pollQuestion || "✨ Who has the best vibe?";
  $("groupPollMembers").innerHTML = room.members
    .map((m) => `<button type="button" class="chip" onclick="voteGroupPoll('${escapeHtml(m.userId)}')">@${escapeHtml(m.name)}</button>`)
    .join("");

  $("groupPollResults").innerHTML = (room.pollVotes || [])
    .slice(0, 3)
    .map((v) => {
      const right = v.unlocked
        ? `<span style="color:#fde68a;font-weight:700">${escapeHtml(v.voterReveal)}</span>`
        : `<button class="btn-stars sm" onclick="buyPollReveal('${v.id}')">Who picked? 10 ⭐</button>`;
      return `
        <div class="poll-result-row">
          <span>🏆 <strong>${escapeHtml(v.targetName)}</strong> — ${escapeHtml(v.question)}</span>
          ${right}
        </div>
      `;
    })
    .join("");

  // Target dropdown
  const sel = $("groupTargetSelect");
  const prev = sel.value || "Everyone";
  const opts = [`<option value="Everyone">Everyone in group</option>`].concat(
    room.members.map((m) => `<option value="${escapeHtml(m.name)}">@${escapeHtml(m.name)}</option>`)
  );
  sel.innerHTML = opts.join("");
  sel.value = prev;

  const feed = $("groupFeedList");
  if (!room.messages.length) {
    feed.innerHTML = `<div class="msg-card"><p class="muted" style="margin:0">Room is live! Invite your Telegram group and drop the first anonymous roast.</p></div>`;
    return;
  }
  feed.innerHTML = room.messages
    .map((m) => {
      const myR = m.reactions?.myReactions || [];
      const revealHtml = m.senderReveal ? `<div class="msg-hint">🕵️ ${escapeHtml(m.senderReveal)}</div>` : "";
      const freeBtn =
        !m.unlocked && state.profile.freeHints > 0
          ? `<button class="btn-secondary sm" onclick="unlockGroupFree('${m.id}')">🔍 Free Reveal</button>`
          : "";
      const starsBtn = !m.unlocked
        ? `<button class="btn-stars sm" onclick="buyGroupReveal('${m.id}')">Who sent? 15 ⭐</button>`
        : "";
      return `
        <div class="msg-card">
          <div class="msg-meta"><span>🎯 To: ${escapeHtml(m.targetName)}</span><span>${formatTimeAgo(m.createdAt)}</span></div>
          <p class="msg-text">${escapeHtml(m.text)}</p>
          ${revealHtml}
          <div class="react-row">
            <button class="react-btn ${myR.includes("fire") ? "active" : ""}" onclick="reactGroup('${m.id}', 'fire')">🔥 ${m.reactions.fire}</button>
            <button class="react-btn ${myR.includes("skull") ? "active" : ""}" onclick="reactGroup('${m.id}', 'skull')">💀 ${m.reactions.skull}</button>
            <button class="react-btn ${myR.includes("heart") ? "active" : ""}" onclick="reactGroup('${m.id}', 'heart')">💘 ${m.reactions.heart}</button>
          </div>
          <div class="msg-actions">${freeBtn}${starsBtn}</div>
        </div>
      `;
    })
    .join("");
}

async function loadInbox() {
  const data = await api(`/api/inbox?userId=${encodeURIComponent(state.user.userId)}`);
  state.profile = data.profile;
  state.inbox = data.messages;
  renderInbox();
}

async function refreshGroupState() {
  if (!state.activeRoom) return;
  try {
    const data = await api(
      `/api/group/state?roomId=${encodeURIComponent(state.activeRoom.roomId)}&userId=${encodeURIComponent(state.user.userId)}`
    );
    state.activeRoom = data.room;
    renderGroupRoom();
  } catch {
    // ignore transient poll error
  }
}

async function processStarsPayment(itemKey, targetId = "", roomId = "") {
  const res = await api("/api/create-invoice", "POST", {
    itemKey,
    userId: state.user.userId,
    targetId
  });
  if (res.demo) {
    await api("/api/confirm-payment", "POST", {
      itemKey,
      userId: state.user.userId,
      targetId,
      roomId
    });
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
    showToast(`Unlocked (${res.stars} ⭐)!`);
    await loadInbox();
    if (roomId) await refreshGroupState();
    return;
  }
  if (tg && tg.openInvoice) {
    tg.openInvoice(res.invoiceLink, async (status) => {
      if (status === "paid") {
        await api("/api/confirm-payment", "POST", {
          itemKey,
          userId: state.user.userId,
          targetId,
          roomId
        });
        if (tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
        showToast("Unlocked with Telegram Stars ⭐");
        await loadInbox();
        if (roomId) await refreshGroupState();
      }
    });
  }
}

window.unlockHintFree = async (messageId) => {
  try {
    const data = await api("/api/unlock-hint", "POST", {
      userId: state.user.userId,
      messageId,
      level: 1,
      useFree: true
    });
    state.profile = data.profile;
    await loadInbox();
    showToast("Unlocked!");
  } catch (e) {
    showToast(e.message);
  }
};

window.buyHint = async (messageId, itemKey) => {
  try {
    await processStarsPayment(itemKey, messageId);
  } catch (e) {
    showToast(e.message);
  }
};

window.voteGroupPoll = async (targetUserId) => {
  if (!state.activeRoom) return;
  try {
    const data = await api("/api/group/poll/vote", "POST", {
      roomId: state.activeRoom.roomId,
      targetUserId,
      ...state.user
    });
    state.activeRoom = data.room;
    renderGroupRoom();
    showToast("Voted anonymously!");
  } catch (e) {
    showToast(e.message);
  }
};

window.buyPollReveal = async (voteId) => {
  if (!state.activeRoom) return;
  try {
    await processStarsPayment("poll_reveal", voteId, state.activeRoom.roomId);
  } catch (e) {
    showToast(e.message);
  }
};

window.reactGroup = async (messageId, emoji) => {
  if (!state.activeRoom) return;
  try {
    await api("/api/group/react", "POST", {
      roomId: state.activeRoom.roomId,
      messageId,
      userId: state.user.userId,
      emoji
    });
    await refreshGroupState();
  } catch (e) {
    showToast(e.message);
  }
};

window.unlockGroupFree = async (messageId) => {
  if (!state.activeRoom) return;
  try {
    const data = await api("/api/group/unlock-hint", "POST", {
      roomId: state.activeRoom.roomId,
      messageId,
      userId: state.user.userId,
      useFree: true
    });
    state.profile = data.profile;
    $("freeHintsCount").textContent = state.profile.freeHints;
    await refreshGroupState();
    showToast("Sender revealed!");
  } catch (e) {
    showToast(e.message);
  }
};

window.buyGroupReveal = async (messageId) => {
  if (!state.activeRoom) return;
  try {
    await processStarsPayment("group_reveal", messageId, state.activeRoom.roomId);
  } catch (e) {
    showToast(e.message);
  }
};

window.openStoryModal = (messageId) => {
  const msg = state.inbox.find((m) => m.id === messageId);
  if (!msg) return;
  state.activeStoryMsg = msg;
  $("replyInput").value = msg.reply || "";
  $("storyModal").classList.remove("hidden");
  drawStoryCard();
};

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text || "").split(/\s+/);
  let line = "";
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const test = line + words[i] + " ";
    if (ctx.measureText(test).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, curY);
      line = words[i] + " ";
      curY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line.trim()) ctx.fillText(line.trim(), x, curY);
  return curY + lineHeight;
}

function isRtlText(str) {
  return /[\u0600-\u06FF]/.test(String(str || ""));
}

function drawCanvasMultiline(ctx, text, leftX, rightX, y, maxWidth, lineHeight) {
  const rtl = isRtlText(text);
  ctx.direction = rtl ? "rtl" : "ltr";
  ctx.textAlign = rtl ? "right" : "left";
  return wrapCanvasText(ctx, text, rtl ? rightX : leftX, y, maxWidth, lineHeight);
}

function drawStoryCard() {
  const msg = state.activeStoryMsg;
  if (!msg) return;
  const canvas = $("storyCanvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#ff2e93");
  grad.addColorStop(0.55, "#7c3aed");
  grad.addColorStop(1, "#00c2ff");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(15, 15, 30, 0.92)";
  ctx.beginPath();
  ctx.roundRect(56, 130, w - 112, 420, 32);
  ctx.fill();

  ctx.direction = isRtlText(msg.prompt) ? "rtl" : "ltr";
  ctx.textAlign = isRtlText(msg.prompt) ? "right" : "left";
  ctx.fillStyle = "#00e5ff";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText(msg.prompt || "SecretDrop", isRtlText(msg.prompt) ? w - 92 : 92, 190);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 34px sans-serif";
  drawCanvasMultiline(ctx, msg.text, 92, w - 92, 260, w - 184, 46);

  const reply = $("replyInput").value.trim();
  if (reply) {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(56, 585, w - 112, 190, 28);
    ctx.fill();

    ctx.direction = "ltr";
    ctx.textAlign = "left";
    ctx.fillStyle = "#7c3aed";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(state.lang === "fa" ? "پاسخ من:" : "My reply:", 92, 632);

    ctx.fillStyle = "#111827";
    ctx.font = "bold 30px sans-serif";
    drawCanvasMultiline(ctx, reply, 92, w - 92, 682, w - 184, 40);
  }

  ctx.direction = "ltr";
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText("🤫 Send me one: t.me/" + state.config.botUsername, 92, h - 55);
}

async function boot() {
  initUserIdentity();
  state.config = await api("/api/config");

  const startTarget = parseStartParam();
  const referredBy = startTarget && startTarget.type === "user" ? startTarget.id : "";

  const profRes = await api("/api/profile", "POST", {
    ...state.user,
    referredBy
  });
  state.profile = profRes.profile;
  state.sendTargetId = state.user.userId;
  if ($("referralCount")) $("referralCount").textContent = state.profile.referrals || 0;

  const tgLang = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.language_code) || navigator.language || "en";
  applyLang(String(tgLang).toLowerCase().startsWith("fa") ? "fa" : "en");

  $("myShareLink").value = buildShareUrl(`u_${state.user.userId}`);
  await loadInbox();

  if (startTarget && startTarget.type === "user" && startTarget.id !== state.user.userId) {
    state.sendTargetId = startTarget.id;
    switchTab("send");
  } else if (startTarget && startTarget.type === "group") {
    try {
      const joined = await api("/api/group/join", "POST", {
        roomId: startTarget.id,
        ...state.user
      });
      state.activeRoom = joined.room;
      renderGroupRoom();
      switchTab("group");
    } catch {
      switchTab("group");
    }
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  $("langToggle").addEventListener("click", () => {
    applyLang(state.lang === "en" ? "fa" : "en");
  });

  $("btnCopyLink").addEventListener("click", async () => {
    await navigator.clipboard.writeText($("myShareLink").value);
    showToast("Secret link copied!");
  });

  $("btnCopyCaption").addEventListener("click", async () => {
    const link = $("myShareLink").value;
    const text =
      state.lang === "fa"
        ? `🤫 یه حرف رک یا اعتراف ناشناس بهم بزن — اسمت نمیاد! 👇\n${link}`
        : `🤫 Be 100% honest with me — it's completely anonymous! 👇\n${link}`;
    await navigator.clipboard.writeText(text);
    showToast("Caption + Link copied! Paste in Story or Group!");
  });

  $("btnShareTelegram").addEventListener("click", () => {
    const text =
      state.lang === "fa"
        ? "🤫 یه حرف رک یا اعتراف ناشناس بهم بزن — اسمت نمیاد!"
        : "🤫 Send me an anonymous confession or crush!";
    openTelegramShare($("myShareLink").value, text);
  });

  $("btnInviteFreeClue").addEventListener("click", () => {
    const text =
      state.lang === "fa"
        ? "🎁 بیا SecretDrop، یه پیام ناشناس برام بذار و لینک خودت رو هم بساز! 👇"
        : "🎁 Drop an anonymous secret for me on SecretDrop & get your own link! 👇";
    openTelegramShare($("myShareLink").value, text);
  });

  $("btnRefreshInbox").addEventListener("click", loadInbox);
  $("btnBuyPackSmall").addEventListener("click", async () => {
    if (state.inbox.length > 0) {
      await processStarsPayment("hint_basic", state.inbox[0].id);
    } else {
      showToast("Get your first secret message to use 1x Clue!");
    }
  });
  $("btnBuyPack").addEventListener("click", () => processStarsPayment("hint_pack_5"));
  $("btnBuyPass").addEventListener("click", () => processStarsPayment("vip_unlimited_7d"));

  document.querySelectorAll("#groupModeChips .chip").forEach((c) => {
    c.addEventListener("click", () => {
      document.querySelectorAll("#groupModeChips .chip").forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      state.groupMode = c.dataset.mode;
    });
  });

  $("btnCreateGroup").addEventListener("click", async () => {
    try {
      const data = await api("/api/group/create", "POST", {
        ...state.user,
        title: $("newGroupTitle").value.trim() || `${state.user.name}'s Group Room`,
        mode: state.groupMode
      });
      state.activeRoom = data.room;
      renderGroupRoom();
      switchTab("group");
      showToast(`Room ${data.room.roomId} created!`);
    } catch (e) {
      showToast(e.message);
    }
  });

  $("btnJoinGroup").addEventListener("click", async () => {
    const code = $("joinRoomInput").value.trim().toUpperCase();
    if (!code) return showToast("Enter a room code (e.g. GRP-777)");
    try {
      const data = await api("/api/group/join", "POST", { roomId: code, ...state.user });
      state.activeRoom = data.room;
      renderGroupRoom();
      switchTab("group");
    } catch (e) {
      showToast(e.message);
    }
  });

  $("btnShareGroupRoom").addEventListener("click", () => {
    if (!state.activeRoom) return;
    const url = buildShareUrl(`g_${state.activeRoom.roomId}`);
    openTelegramShare(url, `🔥 Join our anonymous Group Room (${state.activeRoom.roomId}) & vote in the live poll!`);
  });

  $("btnLeaveGroup").addEventListener("click", () => {
    state.activeRoom = null;
    clearInterval(state.groupPollTimer);
    renderGroupRoom();
  });

  $("btnRefreshGroup").addEventListener("click", refreshGroupState);

  $("btnSendGroupMsg").addEventListener("click", async () => {
    if (!state.activeRoom) return;
    const text = $("groupMsgInput").value.trim();
    if (text.length < 2) return showToast("Write a message first!");
    try {
      await api("/api/group/send", "POST", {
        roomId: state.activeRoom.roomId,
        ...state.user,
        targetName: $("groupTargetSelect").value || "Everyone",
        text
      });
      $("groupMsgInput").value = "";
      await refreshGroupState();
      showToast("Dropped anonymously!");
    } catch (e) {
      showToast(e.message);
    }
  });

  document.querySelectorAll("#sendPromptChips .chip").forEach((c) => {
    c.addEventListener("click", () => {
      document.querySelectorAll("#sendPromptChips .chip").forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      state.sendPrompt = c.dataset.prompt;
    });
  });

  $("btnRandomPrompt").addEventListener("click", () => {
    const list = SPICY_PROMPTS[state.lang] || SPICY_PROMPTS.en;
    const picked = list[state.spicyIdx % list.length];
    state.spicyIdx += 1;
    state.sendPrompt = picked;
    $("sendMsgInput").placeholder = picked;
    showToast(picked);
  });

  $("btnSendAnon").addEventListener("click", async () => {
    const text = $("sendMsgInput").value.trim();
    if (text.length < 2) return showToast("Write something first!");
    try {
      await api("/api/send", "POST", {
        toUserId: state.sendTargetId,
        prompt: state.sendPrompt,
        text,
        locked: $("sendLockCheck").checked,
        senderId: state.user.userId,
        senderName: state.user.name,
        senderUsername: state.user.username,
        platform: tg ? tg.platform : "Web"
      });
      $("sendMsgInput").value = "";
      $("sendLockCheck").checked = false;
      $("sentSuccessBox").classList.remove("hidden");
      showToast("Sent anonymously!");
      if (state.sendTargetId === state.user.userId) await loadInbox();
    } catch (e) {
      showToast(e.message);
    }
  });

  $("btnCreateOwnAfterSend").addEventListener("click", () => {
    $("sentSuccessBox").classList.add("hidden");
    switchTab("inbox");
  });

  $("btnCloseStoryModal").addEventListener("click", () => $("storyModal").classList.add("hidden"));
  $("btnSaveReply").addEventListener("click", async () => {
    if (!state.activeStoryMsg) return;
    const reply = $("replyInput").value.trim();
    await api("/api/reply", "POST", {
      userId: state.user.userId,
      messageId: state.activeStoryMsg.id,
      reply
    });
    state.activeStoryMsg.reply = reply;
    drawStoryCard();
    showToast("Card updated!");
  });

  $("btnDownloadCard").addEventListener("click", () => {
    drawStoryCard();
    const link = document.createElement("a");
    link.download = "secretdrop-story.png";
    link.href = $("storyCanvas").toDataURL("image/png");
    link.click();
  });

  $("btnShareStoryLink").addEventListener("click", () => {
    if (!state.activeStoryMsg) return;
    const reply = $("replyInput").value.trim();
    const q = state.activeStoryMsg.text.slice(0, 90);
    const shareMsg =
      state.lang === "fa"
        ? `🤫 ناشناس بهم گفت: «${q}»${reply ? `\n💬 جواب من: «${reply}»` : ""}\n👇 تو هم ناشناس بهم پیام بده:`
        : `🤫 Someone asked: "${q}"${reply ? `\n💬 My reply: "${reply}"` : ""}\n👇 Send me your secret:`;
    openTelegramShare($("myShareLink").value, shareMsg);
  });
}

boot().catch((err) => {
  console.error(err);
  showToast("Error loading app");
});
