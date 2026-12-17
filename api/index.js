const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");

const STORE_PATH = process.env.STORE_PATH || path.join(os.tmpdir(), "secretdrop_store.json");

const CATALOG = {
  unlock_whisper: {
    stars: 10,
    title: "Unlock Secret Whisper",
    desc: "Read the locked secret message + get sender clue #1"
  },
  hint_basic: {
    stars: 5,
    title: "Quick Sender Clue #1",
    desc: "See sender's first letter, name length & device"
  },
  hint_full: {
    stars: 25,
    title: "Full Sender Reveal",
    desc: "Reveal the sender's full name & @username"
  },
  hint_pack_5: {
    stars: 25,
    title: "5x Secret Hint Pack + VIP",
    desc: "Best Value: Unlock 5 clues/whispers + VIP Crown"
  },
  vip_unlimited_7d: {
    stars: 75,
    title: "7-Day Unlimited Reveal Pass",
    desc: "Unlimited sender clues & whispers for 7 days + Golden VIP"
  },
  group_reveal: {
    stars: 15,
    title: "Reveal Who Sent This in Group",
    desc: "See who dropped this anonymous message in the group"
  },
  poll_reveal: {
    stars: 10,
    title: "Reveal Who Picked You",
    desc: "See who voted for you in the Group Poll"
  }
};

const GROUP_POLL_QUESTIONS = [
  "✨ Who in this group has the best vibe?",
  "😂 Who is secretly the funniest here?",
  "💸 Who is most likely to get rich first?",
  "💘 Who gets the most secret crushes?"
];

function createSeedStore() {
  const now = Date.now();
  return {
    profiles: {
      demo_host: {
        userId: "demo_host",
        name: "Alex",
        username: "alex_dev",
        freeHints: 1,
        vip: false,
        referrals: 0,
        createdAt: now
      }
    },
    inboxes: {
      demo_host: [
        {
          id: "msg_seed_1",
          prompt: "💘 Secret Crush",
          text: "I've honestly had a crush on you for months and never said it 👀",
          locked: true,
          unlockedText: false,
          reply: "",
          createdAt: now - 1000 * 60 * 14,
          senderId: "seed_sara",
          senderName: "Sara",
          senderUsername: "sara_k",
          platform: "iOS",
          unlockedLevel: 0
        },
        {
          id: "msg_seed_2",
          prompt: "🔥 Roast me honestly",
          text: "You always say '5 minutes' and show up 40 minutes late 😂",
          locked: false,
          unlockedText: true,
          reply: "",
          createdAt: now - 1000 * 60 * 35,
          senderId: "seed_mike",
          senderName: "Daniel",
          senderUsername: "dan_99",
          platform: "Android",
          unlockedLevel: 0
        }
      ]
    },
    groups: {
      "GRP-777": {
        roomId: "GRP-777",
        title: "Late Night Truth & Roast",
        mode: "roast",
        hostId: "demo_host",
        createdAt: now - 1000 * 60 * 30,
        members: [
          { userId: "demo_host", name: "Alex" },
          { userId: "seed_sara", name: "Sara" },
          { userId: "seed_mike", name: "Daniel" }
        ],
        pollIndex: 0,
        pollVotes: [
          {
            id: "pv_1",
            question: GROUP_POLL_QUESTIONS[0],
            targetUserId: "demo_host",
            targetName: "Alex",
            voterId: "seed_sara",
            voterName: "Sara",
            unlockedBy: []
          }
        ],
        messages: [
          {
            id: "gmsg_1",
            targetName: "Everyone",
            prompt: "🔥 Group Roast",
            text: "Someone in this group still owes everyone pizza from last month 🍕",
            createdAt: now - 1000 * 60 * 12,
            senderId: "seed_sara",
            senderName: "Sara",
            reactions: { fire: ["demo_host"], skull: ["seed_mike"], heart: [] },
            unlockedBy: []
          },
          {
            id: "gmsg_2",
            targetName: "Alex",
            prompt: "🤫 Secret",
            text: "Your playlist in the car is actually fire, don't tell anyone I said that 🎧",
            createdAt: now - 1000 * 60 * 5,
            senderId: "seed_mike",
            senderName: "Daniel",
            reactions: { fire: ["seed_sara"], skull: [], heart: ["demo_host"] },
            unlockedBy: []
          }
        ]
      }
    },
    payments: []
  };
}

function readStore() {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      const seed = createSeedStore();
      writeStore(seed);
      return seed;
    }
    return JSON.parse(fs.readFileSync(STORE_PATH, "utf8"));
  } catch {
    return createSeedStore();
  }
}

function writeStore(store) {
  fs.mkdirSync(path.dirname(STORE_PATH), { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(store), "utf8");
}

function getOrCreateProfile(store, userId, name = "Player", username = "") {
  const id = String(userId || "guest_local");
  if (!store.profiles[id]) {
    store.profiles[id] = {
      userId: id,
      name: String(name || "Player").slice(0, 40),
      username: String(username || "").slice(0, 40),
      freeHints: 1,
      vip: false,
      referrals: 0,
      createdAt: Date.now()
    };
  } else {
    if (name && name !== "Player" && name !== "Guest") {
      store.profiles[id].name = String(name).slice(0, 40);
    }
    if (username) store.profiles[id].username = String(username).slice(0, 40);
  }
  if (!store.inboxes[id]) {
    store.inboxes[id] = [];
  }
  return store.profiles[id];
}

function buildHintText(msg, level) {
  if (!level || level <= 0) return null;
  const sName = String(msg.senderName || "Someone").trim();
  const sUser = String(msg.senderUsername || "").trim();
  const firstChar = sName.charAt(0).toUpperCase() || "?";
  const platform = msg.platform || "Telegram";
  if (level === 1) {
    return `Clue #1: Starts with "${firstChar}" • ${sName.length} letters • Sent from ${platform}`;
  }
  const userPart = sUser ? ` (@${sUser})` : "";
  return `Full Reveal: Sent by ${sName}${userPart}`;
}

function sanitizeInboxMessage(msg) {
  const isLocked = Boolean(msg.locked && !msg.unlockedText);
  return {
    id: msg.id,
    prompt: msg.prompt,
    text: isLocked ? "🔒 Locked Secret Whisper — Tap Unlock to read who & what they said!" : msg.text,
    locked: isLocked,
    reply: msg.reply || "",
    createdAt: msg.createdAt,
    unlockedLevel: msg.unlockedLevel || 0,
    hint: buildHintText(msg, msg.unlockedLevel || 0)
  };
}

function sanitizeGroupMessage(msg, viewerId) {
  const unlocked = Array.isArray(msg.unlockedBy) && msg.unlockedBy.includes(String(viewerId));
  return {
    id: msg.id,
    targetName: msg.targetName || "Everyone",
    prompt: msg.prompt || "🔥 Group Drop",
    text: msg.text,
    createdAt: msg.createdAt,
    reactions: {
      fire: (msg.reactions?.fire || []).length,
      skull: (msg.reactions?.skull || []).length,
      heart: (msg.reactions?.heart || []).length,
      myReactions: [
        (msg.reactions?.fire || []).includes(String(viewerId)) ? "fire" : null,
        (msg.reactions?.skull || []).includes(String(viewerId)) ? "skull" : null,
        (msg.reactions?.heart || []).includes(String(viewerId)) ? "heart" : null
      ].filter(Boolean)
    },
    unlocked,
    senderReveal: unlocked ? `Sent by ${msg.senderName || "Anonymous"}` : null
  };
}

function sanitizeGroupRoom(room, viewerId) {
  const qIdx = (room.pollIndex || 0) % GROUP_POLL_QUESTIONS.length;
  const pollVotes = (room.pollVotes || []).slice(-6).reverse().map((v) => {
    const unlocked = Array.isArray(v.unlockedBy) && v.unlockedBy.includes(String(viewerId));
    return {
      id: v.id,
      question: v.question,
      targetName: v.targetName,
      unlocked,
      voterReveal: unlocked ? `Picked by ${v.voterName}` : null
    };
  });

  return {
    roomId: room.roomId,
    title: room.title,
    mode: room.mode,
    hostId: room.hostId,
    members: room.members,
    pollQuestion: GROUP_POLL_QUESTIONS[qIdx],
    pollVotes,
    messages: room.messages
      .slice()
      .sort((a, b) => b.createdAt - a.createdAt)
      .map((m) => sanitizeGroupMessage(m, viewerId))
  };
}

function parseJsonBody(req) {
  return new Promise((resolve) => {
    if (req.body && typeof req.body === "object") return resolve(req.body);
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

async function createTelegramInvoice(itemKey, userId, targetId) {
  const botToken = process.env.BOT_TOKEN || "";
  const item = CATALOG[itemKey];
  if (!item) return { error: "Invalid item" };
  if (!botToken) {
    return { demo: true, itemKey, stars: item.stars, title: item.title };
  }

  const payload = JSON.stringify({ itemKey, userId, targetId, nonce: crypto.randomBytes(4).toString("hex") });
  const resp = await fetch(`https://api.telegram.org/bot${botToken}/createInvoiceLink`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: item.title,
      description: item.desc,
      payload,
      provider_token: "",
      currency: "XTR",
      prices: [{ label: item.title, amount: item.stars }]
    })
  });
  const json = await resp.json();
  if (!json.ok) {
    return { error: json.description || "Telegram invoice failed" };
  }
  return { invoiceLink: json.result, stars: item.stars };
}

module.exports = async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const route = url.pathname.replace(/^\/api/, "") || "/";

  if (req.method === "GET" && route === "/config") {
    return sendJson(res, 200, {
      botUsername: process.env.BOT_USERNAME || "MindDuelArenaBot",
      appShortName: process.env.APP_SHORT_NAME || "drop",
      starsEnabled: Boolean(process.env.BOT_TOKEN),
      catalog: CATALOG
    });
  }

  if (req.method === "POST" && route === "/profile") {
    const body = await parseJsonBody(req);
    const store = readStore();
    const isNew = !store.profiles[String(body.userId || "guest_local")];
    const profile = getOrCreateProfile(store, body.userId, body.name, body.username);

    if (isNew && body.referredBy && body.referredBy !== profile.userId && store.profiles[String(body.referredBy)]) {
      store.profiles[String(body.referredBy)].freeHints += 1;
      store.profiles[String(body.referredBy)].referrals += 1;
    }

    writeStore(store);
    return sendJson(res, 200, { profile });
  }

  if (req.method === "GET" && route === "/inbox") {
    const userId = String(url.searchParams.get("userId") || "guest_local");
    const store = readStore();
    const profile = getOrCreateProfile(store, userId);
    const messages = (store.inboxes[userId] || [])
      .slice()
      .sort((a, b) => b.createdAt - a.createdAt)
      .map(sanitizeInboxMessage);
    return sendJson(res, 200, { profile, messages });
  }

  if (req.method === "POST" && route === "/send") {
    const body = await parseJsonBody(req);
    const toUserId = String(body.toUserId || "").trim();
    const text = String(body.text || "").trim().slice(0, 400);
    if (!toUserId || text.length < 2) {
      return sendJson(res, 400, { error: "Message is too short or missing recipient" });
    }
    const store = readStore();
    getOrCreateProfile(store, toUserId);
    const locked = Boolean(body.locked);
    const msg = {
      id: "msg_" + crypto.randomBytes(5).toString("hex"),
      prompt: String(body.prompt || "🤫 Secret Message").slice(0, 60),
      text,
      locked,
      unlockedText: !locked,
      reply: "",
      createdAt: Date.now(),
      senderId: String(body.senderId || "anon"),
      senderName: String(body.senderName || "Someone").slice(0, 40),
      senderUsername: String(body.senderUsername || "").slice(0, 40),
      platform: String(body.platform || "Telegram").slice(0, 20),
      unlockedLevel: 0
    };
    store.inboxes[toUserId].unshift(msg);
    writeStore(store);
    return sendJson(res, 200, { ok: true, id: msg.id });
  }

  if (req.method === "POST" && route === "/reply") {
    const body = await parseJsonBody(req);
    const userId = String(body.userId || "");
    const messageId = String(body.messageId || "");
    const reply = String(body.reply || "").trim().slice(0, 300);
    const store = readStore();
    const list = store.inboxes[userId] || [];
    const target = list.find((m) => m.id === messageId);
    if (!target) return sendJson(res, 404, { error: "Message not found" });
    target.reply = reply;
    writeStore(store);
    return sendJson(res, 200, { message: sanitizeInboxMessage(target) });
  }

  if (req.method === "POST" && route === "/unlock-hint") {
    const body = await parseJsonBody(req);
    const userId = String(body.userId || "");
    const messageId = String(body.messageId || "");
    const level = Number(body.level || 1);
    const store = readStore();
    const profile = getOrCreateProfile(store, userId);
    const target = (store.inboxes[userId] || []).find((m) => m.id === messageId);
    if (!target) return sendJson(res, 404, { error: "Message not found" });

    if (body.useFree) {
      if (profile.freeHints <= 0) {
        return sendJson(res, 400, { error: "No free hints remaining" });
      }
      profile.freeHints -= 1;
      target.unlockedText = true;
      target.unlockedLevel = Math.max(target.unlockedLevel || 0, level);
      writeStore(store);
      return sendJson(res, 200, { profile, message: sanitizeInboxMessage(target) });
    }

    return sendJson(res, 400, { error: "Use Stars invoice or free hint" });
  }

  if (req.method === "POST" && route === "/group/create") {
    const body = await parseJsonBody(req);
    const store = readStore();
    const host = getOrCreateProfile(store, body.userId, body.name, body.username);
    const roomId = "GRP-" + crypto.randomBytes(2).toString("hex").toUpperCase();
    const room = {
      roomId,
      title: String(body.title || `${host.name}'s Group Room`).slice(0, 50),
      mode: String(body.mode || "roast"),
      hostId: host.userId,
      createdAt: Date.now(),
      members: [{ userId: host.userId, name: host.name }],
      pollIndex: 0,
      pollVotes: [],
      messages: []
    };
    store.groups[roomId] = room;
    writeStore(store);
    return sendJson(res, 200, { room: sanitizeGroupRoom(room, host.userId) });
  }

  if (req.method === "POST" && route === "/group/join") {
    const body = await parseJsonBody(req);
    const roomId = String(body.roomId || "").trim().toUpperCase();
    const store = readStore();
    const room = store.groups[roomId];
    if (!room) return sendJson(res, 404, { error: "Group room not found" });
    const member = getOrCreateProfile(store, body.userId, body.name, body.username);
    if (!room.members.some((m) => m.userId === member.userId)) {
      room.members.push({ userId: member.userId, name: member.name });
      writeStore(store);
    }
    return sendJson(res, 200, { room: sanitizeGroupRoom(room, member.userId) });
  }

  if (req.method === "GET" && route === "/group/state") {
    const roomId = String(url.searchParams.get("roomId") || "").trim().toUpperCase();
    const viewerId = String(url.searchParams.get("userId") || "");
    const store = readStore();
    const room = store.groups[roomId];
    if (!room) return sendJson(res, 404, { error: "Group room not found" });
    return sendJson(res, 200, { room: sanitizeGroupRoom(room, viewerId) });
  }

  if (req.method === "POST" && route === "/group/poll/vote") {
    const body = await parseJsonBody(req);
    const roomId = String(body.roomId || "").trim().toUpperCase();
    const targetUserId = String(body.targetUserId || "");
    const store = readStore();
    const room = store.groups[roomId];
    if (!room) return sendJson(res, 404, { error: "Group room not found" });
    const voter = getOrCreateProfile(store, body.userId, body.name, body.username);
    const targetMember = room.members.find((m) => m.userId === targetUserId) || { userId: targetUserId, name: "Someone" };
    const qIdx = (room.pollIndex || 0) % GROUP_POLL_QUESTIONS.length;
    if (!room.pollVotes) room.pollVotes = [];
    room.pollVotes.push({
      id: "pv_" + crypto.randomBytes(4).toString("hex"),
      question: GROUP_POLL_QUESTIONS[qIdx],
      targetUserId: targetMember.userId,
      targetName: targetMember.name,
      voterId: voter.userId,
      voterName: voter.name,
      unlockedBy: []
    });
    room.pollIndex = (room.pollIndex || 0) + 1;
    writeStore(store);
    return sendJson(res, 200, { room: sanitizeGroupRoom(room, voter.userId) });
  }

  if (req.method === "POST" && route === "/group/send") {
    const body = await parseJsonBody(req);
    const roomId = String(body.roomId || "").trim().toUpperCase();
    const text = String(body.text || "").trim().slice(0, 400);
    if (text.length < 2) return sendJson(res, 400, { error: "Message too short" });
    const store = readStore();
    const room = store.groups[roomId];
    if (!room) return sendJson(res, 404, { error: "Group room not found" });
    const sender = getOrCreateProfile(store, body.userId, body.name, body.username);
    if (!room.members.some((m) => m.userId === sender.userId)) {
      room.members.push({ userId: sender.userId, name: sender.name });
    }
    const msg = {
      id: "gmsg_" + crypto.randomBytes(5).toString("hex"),
      targetName: String(body.targetName || "Everyone").slice(0, 40),
      prompt: String(body.prompt || "🔥 Group Drop").slice(0, 50),
      text,
      createdAt: Date.now(),
      senderId: sender.userId,
      senderName: sender.name,
      reactions: { fire: [], skull: [], heart: [] },
      unlockedBy: []
    };
    room.messages.unshift(msg);
    writeStore(store);
    return sendJson(res, 200, { message: sanitizeGroupMessage(msg, sender.userId) });
  }

  if (req.method === "POST" && route === "/group/react") {
    const body = await parseJsonBody(req);
    const roomId = String(body.roomId || "").trim().toUpperCase();
    const messageId = String(body.messageId || "");
    const userId = String(body.userId || "");
    const emoji = ["fire", "skull", "heart"].includes(body.emoji) ? body.emoji : "fire";
    const store = readStore();
    const room = store.groups[roomId];
    if (!room) return sendJson(res, 404, { error: "Group room not found" });
    const msg = room.messages.find((m) => m.id === messageId);
    if (!msg) return sendJson(res, 404, { error: "Message not found" });
    if (!msg.reactions) msg.reactions = { fire: [], skull: [], heart: [] };
    const list = msg.reactions[emoji] || [];
    const idx = list.indexOf(userId);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(userId);
    msg.reactions[emoji] = list;
    writeStore(store);
    return sendJson(res, 200, { message: sanitizeGroupMessage(msg, userId) });
  }

  if (req.method === "POST" && route === "/group/unlock-hint") {
    const body = await parseJsonBody(req);
    const roomId = String(body.roomId || "").trim().toUpperCase();
    const messageId = String(body.messageId || "");
    const userId = String(body.userId || "");
    const store = readStore();
    const profile = getOrCreateProfile(store, userId);
    const room = store.groups[roomId];
    if (!room) return sendJson(res, 404, { error: "Group room not found" });
    const msg = room.messages.find((m) => m.id === messageId);
    if (!msg) return sendJson(res, 404, { error: "Message not found" });
    if (body.useFree) {
      if (profile.freeHints <= 0) return sendJson(res, 400, { error: "No free hints remaining" });
      profile.freeHints -= 1;
      if (!msg.unlockedBy) msg.unlockedBy = [];
      if (!msg.unlockedBy.includes(userId)) msg.unlockedBy.push(userId);
      writeStore(store);
      return sendJson(res, 200, { profile, message: sanitizeGroupMessage(msg, userId) });
    }
    return sendJson(res, 400, { error: "Use Stars or free hint" });
  }

  if (req.method === "POST" && route === "/create-invoice") {
    const body = await parseJsonBody(req);
    const result = await createTelegramInvoice(body.itemKey, body.userId, body.targetId);
    if (result.error) return sendJson(res, 400, result);
    return sendJson(res, 200, result);
  }

  if (req.method === "POST" && route === "/confirm-payment") {
    const body = await parseJsonBody(req);
    const userId = String(body.userId || "");
    const itemKey = String(body.itemKey || "");
    const targetId = String(body.targetId || "");
    const roomId = String(body.roomId || "").trim().toUpperCase();
    const item = CATALOG[itemKey];
    if (!item) return sendJson(res, 400, { error: "Unknown item" });

    const store = readStore();
    const profile = getOrCreateProfile(store, userId);
    store.payments.push({ userId, itemKey, stars: item.stars, createdAt: Date.now() });

    if (itemKey === "hint_pack_5") {
      profile.freeHints += 5;
      profile.vip = true;
    } else if (itemKey === "vip_unlimited_7d") {
      profile.freeHints += 99;
      profile.vip = true;
      profile.vipUntil = Date.now() + 7 * 24 * 60 * 60 * 1000;
    } else if (itemKey === "unlock_whisper" || itemKey === "hint_basic" || itemKey === "hint_full") {
      const msg = (store.inboxes[userId] || []).find((m) => m.id === targetId);
      if (msg) {
        msg.unlockedText = true;
        const lvl = itemKey === "hint_full" ? 2 : 1;
        msg.unlockedLevel = Math.max(msg.unlockedLevel || 0, lvl);
      }
    } else if (itemKey === "group_reveal" && roomId && store.groups[roomId]) {
      const gmsg = store.groups[roomId].messages.find((m) => m.id === targetId);
      if (gmsg) {
        if (!gmsg.unlockedBy) gmsg.unlockedBy = [];
        if (!gmsg.unlockedBy.includes(userId)) gmsg.unlockedBy.push(userId);
      }
    } else if (itemKey === "poll_reveal" && roomId && store.groups[roomId]) {
      const pv = (store.groups[roomId].pollVotes || []).find((v) => v.id === targetId);
      if (pv) {
        if (!pv.unlockedBy) pv.unlockedBy = [];
        if (!pv.unlockedBy.includes(userId)) pv.unlockedBy.push(userId);
      }
    }

    writeStore(store);
    return sendJson(res, 200, { ok: true, profile });
  }

  if (req.method === "POST" && route === "/webhook") {
    const update = await parseJsonBody(req);
    const botToken = process.env.BOT_TOKEN || "";
    if (botToken && update.pre_checkout_query) {
      await fetch(`https://api.telegram.org/bot${botToken}/answerPreCheckoutQuery`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pre_checkout_query_id: update.pre_checkout_query.id,
          ok: true
        })
      });
    } else if (botToken && update.message && update.message.chat) {
      const chatId = update.message.chat.id;
      const appUrl = process.env.APP_URL || `https://t.me/${process.env.BOT_USERNAME || "SecretDropArenaBot"}/${process.env.APP_SHORT_NAME || "drop"}`;
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: "🤫 *Welcome to SecretDrop!*\n\nGet anonymous confessions, lock secret whispers, and play live Group Polls with friends.",
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [[{ text: "🚀 Open SecretDrop", url: appUrl }]]
          }
        })
      });
    }
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { error: "Not found" });
};
