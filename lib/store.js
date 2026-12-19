const fs = require("fs");
const os = require("os");
const path = require("path");

const STORE_KEY = "secretdrop:store:v1";

function getRedisConfig() {
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "").trim().replace(/\/+$/, "");
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "").trim();
  if (!url || !token) return null;
  return { url, token };
}

function emptyStore() {
  return {
    profiles: {},
    inboxes: {},
    groups: {},
    payments: []
  };
}

function normalizeStore(raw) {
  const data = raw && typeof raw === "object" ? raw : emptyStore();
  if (!data.profiles || typeof data.profiles !== "object") data.profiles = {};
  if (!data.inboxes || typeof data.inboxes !== "object") data.inboxes = {};
  if (!data.groups || typeof data.groups !== "object") data.groups = {};
  if (!Array.isArray(data.payments)) data.payments = [];
  return data;
}

async function redisGet(cfg) {
  const res = await fetch(`${cfg.url}/get/${encodeURIComponent(STORE_KEY)}`, {
    headers: { Authorization: `Bearer ${cfg.token}` }
  });
  if (!res.ok) throw new Error(`Redis GET failed: ${res.status}`);
  const json = await res.json();
  if (!json.result) return null;
  return typeof json.result === "string" ? JSON.parse(json.result) : json.result;
}

async function redisSet(cfg, data) {
  const res = await fetch(`${cfg.url}/set/${encodeURIComponent(STORE_KEY)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(`Redis SET failed: ${res.status}`);
}

function createStoreManager(localFilePath) {
  const filePath = localFilePath || path.join(os.tmpdir(), "secretdrop_store.json");
  return {
    storageMode() {
      return getRedisConfig() ? "upstash_redis" : "local_file";
    },

    async read() {
      const cfg = getRedisConfig();
      if (cfg) {
        try {
          const remote = await redisGet(cfg);
          if (remote) return normalizeStore(remote);
          const fresh = emptyStore();
          await redisSet(cfg, fresh);
          return fresh;
        } catch (err) {
          console.error("Redis read error, falling back to local file:", err.message);
        }
      }

      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      if (!fs.existsSync(filePath)) {
        const fresh = emptyStore();
        fs.writeFileSync(filePath, JSON.stringify(fresh), "utf8");
        return fresh;
      }
      try {
        return normalizeStore(JSON.parse(fs.readFileSync(filePath, "utf8")));
      } catch {
        return emptyStore();
      }
    },

    async write(data) {
      const normalized = normalizeStore(data);
      const cfg = getRedisConfig();
      if (cfg) {
        try {
          await redisSet(cfg, normalized);
          return;
        } catch (err) {
          console.error("Redis write error, falling back to local file:", err.message);
        }
      }
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(filePath, JSON.stringify(normalized), "utf8");
    }
  };
}

function buildAdminSummary(store, storageMode) {
  const profiles = Object.values(store.profiles || {}).filter((p) => p.userId !== "guest_local");
  const botStarters = profiles.filter((p) => p.startedBot);
  const totalInboxMessages = Object.values(store.inboxes || {}).reduce(
    (sum, list) => sum + (Array.isArray(list) ? list.length : 0),
    0
  );
  const groups = Object.values(store.groups || {});
  const totalGroupMessages = groups.reduce(
    (sum, g) => sum + (Array.isArray(g.messages) ? g.messages.length : 0),
    0
  );
  const totalStarsRevenue = (store.payments || []).reduce((sum, p) => sum + Number(p.stars || 0), 0);

  const sortedUsers = [...profiles].sort((a, b) => (b.lastSeenAt || b.createdAt || 0) - (a.lastSeenAt || a.createdAt || 0));

  return {
    storageMode,
    totalUsers: profiles.length,
    botStartersCount: botStarters.length,
    totalInboxMessages,
    totalGroups: groups.length,
    totalGroupMessages,
    totalStarsRevenue,
    totalPaymentsCount: (store.payments || []).length,
    users: sortedUsers.slice(0, 30).map((u) => ({
      userId: u.userId,
      name: u.name,
      username: u.username || "",
      vip: Boolean(u.vip),
      startedBot: Boolean(u.startedBot),
      inboxCount: Array.isArray(store.inboxes?.[u.userId]) ? store.inboxes[u.userId].length : 0
    })),
    recentPayments: [...(store.payments || [])].slice(-20).reverse()
  };
}

module.exports = {
  createStoreManager,
  buildAdminSummary
};
