const { useEffect, useMemo, useState } = React;

const API_BASE = "/api";

const announcementTypes = [
  { value: "exam", label: "Sınav Duyurusu" },
  { value: "event", label: "Etkinlik Duyurusu" },
  { value: "food", label: "Yemekhane Menüsü" },
  { value: "library", label: "Kütüphane Duyurusu" }
];

const channels = [
  { value: "email", label: "E-posta", icon: "mail" },
  { value: "sms", label: "SMS", icon: "message-square" },
  { value: "push", label: "Push", icon: "bell-ring" }
];

const roles = {
  student: "Öğrenci",
  teacher: "Öğretmen"
};

const channelLabels = {
  email: "E-posta",
  sms: "SMS",
  push: "Push"
};

function Icon({ name, size = 18 }) {
  return <i data-lucide={name} style={{ width: size, height: size }} aria-hidden="true"></i>;
}

function ChannelCheckboxes({ value, onChange, compact = false }) {
  const toggle = (channel) => {
    const next = value.includes(channel)
      ? value.filter((item) => item !== channel)
      : [...value, channel];

    onChange(next.length > 0 ? next : value);
  };

  return (
    <div className={compact ? "channel-row compact" : "channel-row"}>
      {channels.map((channel) => (
        <label
          className={value.includes(channel.value) ? "channel-pill selected" : "channel-pill"}
          key={channel.value}
        >
          <input
            type="checkbox"
            checked={value.includes(channel.value)}
            onChange={() => toggle(channel.value)}
          />
          <Icon name={channel.icon} />
          <span>{channel.label}</span>
        </label>
      ))}
    </div>
  );
}

function UserForm({ onCreated, busy }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("student");
  const [preferences, setPreferences] = useState(["push"]);

  const submit = async (event) => {
    event.preventDefault();
    await onCreated({ name, role, preferences });
    setName("");
    setRole("student");
    setPreferences(["push"]);
  };

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Kullanıcı Yönetimi</p>
          <h2>Yeni kullanıcı ekle</h2>
        </div>
        <Icon name="user-plus" size={22} />
      </div>

      <form className="form-grid" onSubmit={submit}>
        <label>
          Ad Soyad
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Örn. Ayşe Yılmaz"
            required
          />
        </label>

        <label>
          Rol
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="student">Öğrenci</option>
            <option value="teacher">Öğretmen</option>
          </select>
        </label>

        <div className="field-span">
          <span className="field-title">Bildirim tercihleri</span>
          <ChannelCheckboxes value={preferences} onChange={setPreferences} />
        </div>

        <button className="primary-button" type="submit" disabled={busy}>
          <Icon name="plus-circle" />
          <span>Kullanıcıyı Ekle</span>
        </button>
      </form>
    </section>
  );
}

function PreferencePanel({ users, onUpdate, busy }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Observer Aboneleri</p>
          <h2>Bildirim tercihleri</h2>
        </div>
        <Icon name="sliders-horizontal" size={22} />
      </div>

      {users.length === 0 ? (
        <p className="empty-state">Henüz kullanıcı yok. Önce öğrenci veya öğretmen ekleyin.</p>
      ) : (
        <div className="user-list">
          {users.map((user) => (
            <div className="user-row" key={user.id}>
              <div>
                <strong>{user.name}</strong>
                <span>{roles[user.role]}</span>
              </div>
              <ChannelCheckboxes
                compact
                value={user.preferences}
                onChange={(preferences) => onUpdate(user.id, preferences)}
              />
            </div>
          ))}
        </div>
      )}

      {busy && <p className="saving">Tercihler güncelleniyor...</p>}
    </section>
  );
}

function AnnouncementForm({ onCreated, busy }) {
  const [type, setType] = useState("exam");
  const [priority, setPriority] = useState("normal");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    await onCreated({ type, title, content, priority });
    setType("exam");
    setPriority("normal");
    setTitle("");
    setContent("");
  };

  return (
    <section className="panel admin-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Admin Paneli</p>
          <h2>Yeni duyuru oluştur</h2>
        </div>
        <Icon name="megaphone" size={24} />
      </div>

      <form className="form-grid" onSubmit={submit}>
        <label>
          Duyuru türü
          <select value={type} onChange={(event) => setType(event.target.value)}>
            {announcementTypes.map((item) => (
              <option value={item.value} key={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Öncelik
          <select value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="normal">Normal</option>
            <option value="high">Yüksek</option>
            <option value="urgent">Acil</option>
          </select>
        </label>

        <label className="field-span">
          Başlık
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Örn. Final sınav takvimi yayınlandı"
            required
          />
        </label>

        <label className="field-span">
          İçerik
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Duyuru içeriğini yazın..."
            required
            rows="5"
          ></textarea>
        </label>

        <button className="primary-button wide" type="submit" disabled={busy}>
          <Icon name="send" />
          <span>Duyuruyu Yayınla</span>
        </button>
      </form>
    </section>
  );
}

function AnnouncementTimeline({ announcements }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Publisher Çıktısı</p>
          <h2>Yayınlanan duyurular</h2>
        </div>
        <Icon name="radio" size={22} />
      </div>

      {announcements.length === 0 ? (
        <p className="empty-state">Henüz duyuru yayınlanmadı.</p>
      ) : (
        <div className="announcement-list">
          {announcements.map((announcement) => {
            const typeLabel =
              announcementTypes.find((item) => item.value === announcement.type)?.label || "Duyuru";
            return (
              <article className="announcement-item" key={announcement.id}>
                <div>
                  <span className={`priority ${announcement.priority}`}>{announcement.priority}</span>
                  <span className="type-label">{typeLabel}</span>
                </div>
                <h3>{announcement.title}</h3>
                <p>{announcement.content}</p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function NotificationBoard({ notifications }) {
  const grouped = useMemo(() => {
    return notifications.reduce((acc, notification) => {
      acc[notification.channel] = (acc[notification.channel] || 0) + 1;
      return acc;
    }, {});
  }, [notifications]);

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">NotificationFactory</p>
          <h2>Üretilen bildirimler</h2>
        </div>
        <Icon name="bell" size={22} />
      </div>

      <div className="stats-grid">
        {channels.map((channel) => (
          <div className="stat" key={channel.value}>
            <Icon name={channel.icon} />
            <span>{channel.label}</span>
            <strong>{grouped[channel.value] || 0}</strong>
          </div>
        ))}
      </div>

      {notifications.length === 0 ? (
        <p className="empty-state">Henüz bildirim üretilmedi.</p>
      ) : (
        <div className="notification-list">
          {notifications.slice(0, 8).map((notification) => (
            <div className="notification-row" key={notification.id}>
              <span>{channelLabels[notification.channel]}</span>
              <p>{notification.message}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function SystemLogs({ logs, onReset }) {
  return (
    <section className="terminal">
      <div className="terminal-heading">
        <div>
          <p className="eyebrow">Singleton Logger</p>
          <h2>Sistem Logları / Terminal</h2>
        </div>
        <button className="ghost-button" type="button" onClick={onReset}>
          <Icon name="rotate-ccw" />
          <span>Temizle</span>
        </button>
      </div>

      <div className="terminal-body">
        {logs.length === 0 ? (
          <p className="terminal-line">Sistem logu bekleniyor...</p>
        ) : (
          logs.map((log) => (
            <p className="terminal-line" key={log.id}>
              <span>{new Date(log.createdAt).toLocaleTimeString("tr-TR")}</span>
              <strong>{log.level}</strong>
              {log.message}
            </p>
          ))
        )}
      </div>
    </section>
  );
}

function App() {
  const [state, setState] = useState({
    users: [],
    announcements: [],
    notifications: [],
    logs: []
  });
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");

  const refreshState = async () => {
    const response = await fetch(`${API_BASE}/state`);
    const data = await response.json();
    setState(data);
  };

  useEffect(() => {
    refreshState();
    const timer = setInterval(refreshState, 1500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, [state, busy]);

  const request = async (url, options, successMessage) => {
    setBusy(true);
    setToast("");

    try {
      const response = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...options
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "İşlem başarısız oldu.");
      }

      setState(data.state || data);
      setToast(successMessage);
    } catch (error) {
      setToast(error.message);
    } finally {
      setBusy(false);
    }
  };

  const addUser = (payload) =>
    request(
      `${API_BASE}/users`,
      { method: "POST", body: JSON.stringify(payload) },
      "Kullanıcı eklendi ve Observer listesine alındı."
    );

  const updatePreferences = (userId, preferences) =>
    request(
      `${API_BASE}/users/${userId}/preferences`,
      { method: "PATCH", body: JSON.stringify({ preferences }) },
      "Bildirim tercihleri güncellendi."
    );

  const createAnnouncement = (payload) =>
    request(
      `${API_BASE}/announcements`,
      { method: "POST", body: JSON.stringify(payload) },
      "Duyuru yayınlandı; observer ve factory akışı tamamlandı."
    );

  const resetDemo = () =>
    request(`${API_BASE}/reset`, { method: "POST" }, "Demo verileri temizlendi.");

  return (
    <main>
      <header className="app-header">
        <div>
          <p className="eyebrow">Akıllı Kampüs</p>
          <h1>Duyuru ve Bildirim Yönetim Sistemi</h1>
          <p>
            Katmanlı mimari, Observer, Factory ve Singleton desenleriyle çalışan
            üniversite duyuru simülasyonu.
          </p>
        </div>
        <div className="header-badges">
          <span>React</span>
          <span>Node.js</span>
          <span>Express</span>
        </div>
      </header>

      {toast && <div className="toast">{toast}</div>}

      <div className="layout">
        <div className="left-column">
          <UserForm onCreated={addUser} busy={busy} />
          <PreferencePanel users={state.users} onUpdate={updatePreferences} busy={busy} />
        </div>

        <div className="center-column">
          <AnnouncementForm onCreated={createAnnouncement} busy={busy} />
          <AnnouncementTimeline announcements={state.announcements} />
        </div>

        <div className="right-column">
          <NotificationBoard notifications={state.notifications} />
          <SystemLogs logs={state.logs} onReset={resetDemo} />
        </div>
      </div>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
