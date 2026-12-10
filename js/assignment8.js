(() => {
  const LOGIN_LOG_KEY = 'jovensSecurityLogs';
  const IDS_KEY = 'jovensA8IdsEvents';

  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[ch]));

  function makeSeedEvents() {
    const now = Date.now();
    return [
      { time: now - 8 * 60_000, ip: '192.0.2.25', category: 'Normal browsing', message: 'Normal page request pattern observed.', severity: 'low' },
      { time: now - 6 * 60_000, ip: '198.51.100.42', category: 'Authentication anomaly', message: 'Repeated failed-login pattern crossed the demo threshold.', severity: 'warning' },
      { time: now - 4 * 60_000, ip: '203.0.113.77', category: 'Traffic anomaly', message: 'Synthetic traffic burst exceeded the demo availability threshold.', severity: 'critical' },
      { time: now - 2 * 60_000, ip: '198.51.100.88', category: 'Input anomaly', message: 'Script-like input pattern was flagged for review in the demo monitor.', severity: 'warning' }
    ];
  }

  function loadIdsEvents() {
    try {
      const saved = JSON.parse(localStorage.getItem(IDS_KEY) || 'null');
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (_) {}
    const seeded = makeSeedEvents();
    localStorage.setItem(IDS_KEY, JSON.stringify(seeded));
    return seeded;
  }

  function loadLoginLogs() {
    try {
      const logs = JSON.parse(localStorage.getItem(LOGIN_LOG_KEY) || '[]');
      return Array.isArray(logs) ? logs : [];
    } catch (_) {
      return [];
    }
  }

  function getMetrics() {
    const loginLogs = loadLoginLogs();
    const idsEvents = loadIdsEvents();
    const loginAttempts = loginLogs.filter((log) => /failed login attempt|authenticated successfully/i.test(log.message || '')).length;
    const failedLogins = loginLogs.filter((log) => /failed login attempt/i.test(log.message || '')).length;
    const suspicious = idsEvents.filter((event) => event.severity === 'warning' || event.severity === 'critical');
    const suspiciousIps = new Set(suspicious.map((event) => event.ip));
    const detectedAttacks = idsEvents.filter((event) => /authentication anomaly|traffic anomaly|input anomaly/i.test(event.category)).length;
    const criticalCount = idsEvents.filter((event) => event.severity === 'critical').length;
    const warningCount = idsEvents.filter((event) => event.severity === 'warning').length + failedLogins;
    const threatLevel = criticalCount > 0 ? 'HIGH' : warningCount >= 2 ? 'ELEVATED' : warningCount === 1 ? 'GUARDED' : 'LOW';
    return {
      loginLogs, idsEvents, loginAttempts, failedLogins,
      suspiciousIps: suspiciousIps.size,
      detectedAttacks,
      securityEvents: loginLogs.length + idsEvents.length,
      threatLevel
    };
  }

  function metric(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function render() {
    const metrics = getMetrics();
    metric('a8-total-logins', metrics.loginAttempts);
    metric('a8-failed-logins', metrics.failedLogins);
    metric('a8-suspicious-ips', metrics.suspiciousIps);
    metric('a8-detected-attacks', metrics.detectedAttacks);
    metric('a8-security-events', metrics.securityEvents);
    metric('a8-threat-level', metrics.threatLevel);

    const threat = document.getElementById('a8-threat-card');
    if (threat) threat.dataset.level = metrics.threatLevel.toLowerCase();

    const updated = document.getElementById('a8-last-updated');
    if (updated) updated.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });

    const rows = document.getElementById('a8-event-rows');
    if (rows) {
      const loginRows = metrics.loginLogs.slice(0, 6).map((log) => ({
        time: log.time,
        ip: 'Browser-local',
        category: /failed/i.test(log.message || '') ? 'Failed login' : /authenticated/i.test(log.message || '') ? 'Successful login' : 'Website event',
        message: log.message,
        severity: log.type === 'warning' ? 'warning' : log.type === 'success' ? 'low' : 'info'
      }));
      const idRows = metrics.idsEvents.map((event) => ({ ...event, time: new Date(event.time).toLocaleString() }));
      const combined = [...loginRows, ...idRows].slice(0, 10);
      rows.innerHTML = combined.map((event) => `
        <tr>
          <td>${escapeHtml(event.time)}</td>
          <td><code>${escapeHtml(event.ip)}</code></td>
          <td>${escapeHtml(event.category)}</td>
          <td>${escapeHtml(event.message)}</td>
          <td><span class="a8-severity ${escapeHtml(event.severity)}">${escapeHtml(event.severity).toUpperCase()}</span></td>
        </tr>
      `).join('');
    }

    window.dispatchEvent(new CustomEvent('jovens:a8-metrics', { detail: metrics }));
    return metrics;
  }

  function simulateSuspicious() {
    const events = loadIdsEvents();
    const now = Date.now();
    const batch = [
      { time: now, ip: '203.0.113.54', category: 'Traffic anomaly', message: 'Synthetic request rate increased sharply over the demo baseline.', severity: 'critical' },
      { time: now + 1, ip: '198.51.100.64', category: 'Authentication anomaly', message: 'Synthetic repeated-login pattern flagged for investigation.', severity: 'warning' },
      { time: now + 2, ip: '198.51.100.91', category: 'Input anomaly', message: 'Synthetic suspicious input pattern blocked by the demo control.', severity: 'warning' }
    ];
    localStorage.setItem(IDS_KEY, JSON.stringify([...batch, ...events].slice(0, 25)));
    return render();
  }

  function resetDemo() {
    localStorage.setItem(IDS_KEY, JSON.stringify(makeSeedEvents()));
    return render();
  }

  function focusDashboard() {
    document.getElementById('security-dashboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return getMetrics();
  }

  window.JovensA8 = {
    render,
    simulateSuspicious,
    resetDemo,
    focusDashboard,
    getMetrics
  };

  document.addEventListener('DOMContentLoaded', () => {
    render();
    document.getElementById('a8-refresh')?.addEventListener('click', render);
    document.getElementById('a8-simulate')?.addEventListener('click', simulateSuspicious);
    document.getElementById('a8-reset')?.addEventListener('click', resetDemo);
    window.addEventListener('storage', (event) => {
      if ([LOGIN_LOG_KEY, IDS_KEY].includes(event.key)) render();
    });
  });
})();
