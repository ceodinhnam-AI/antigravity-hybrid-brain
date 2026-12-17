'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { normalizePhoneVN, stripControlChars } = require('./security');

const DEFAULT_SETTINGS = {
  bank_code: 'ACB',
  bank_name: 'Ngân hàng ACB - Chi nhánh Bến Thành',
  bank_stk: '51982139',
  account_name: 'NGUYEN DINH NAM',
  transfer_prefix: 'KDAI',
  min_amount: '0',
  course_name: 'Phát Triển Kinh Doanh Bằng A.I'
};

function createEmptyState() {
  return {
    seq_lead: 0,
    seq_tx: 0,
    settings: { ...DEFAULT_SETTINGS },
    leads: [],
    transactions: []
  };
}

function initStore(storePath) {
  let state = createEmptyState();
  const upstashUrl = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '').replace(/\/+$/, '');
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
  const redisKey = 'npm_mini_crm_state_v1';
  const persistenceMode = upstashUrl && upstashToken ? 'upstash-redis' : 'vercel-tmp';

  function loadDisk() {
    try {
      if (fs.existsSync(storePath)) {
        const raw = fs.readFileSync(storePath, 'utf8');
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state = {
            seq_lead: Number(parsed.seq_lead || 0),
            seq_tx: Number(parsed.seq_tx || 0),
            settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
            leads: Array.isArray(parsed.leads) ? parsed.leads : [],
            transactions: Array.isArray(parsed.transactions) ? parsed.transactions : []
          };
        }
      }
    } catch {
      state = createEmptyState();
    }
  }

  function saveDisk() {
    try {
      fs.mkdirSync(path.dirname(storePath), { recursive: true });
      const tmp = `${storePath}.${process.pid}.${Date.now()}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(state), 'utf8');
      fs.renameSync(tmp, storePath);
    } catch {
      // In-memory state still remains alive for warm serverless container
    }
  }

  async function syncFromCloud() {
    loadDisk();
    if (!upstashUrl || !upstashToken) return;
    try {
      const resp = await fetch(`${upstashUrl}/get/${encodeURIComponent(redisKey)}`, {
        headers: { Authorization: `Bearer ${upstashToken}` }
      });
      if (!resp.ok) return;
      const json = await resp.json();
      if (json && typeof json.result === 'string' && json.result) {
        const parsed = JSON.parse(json.result);
        state = {
          seq_lead: Number(parsed.seq_lead || 0),
          seq_tx: Number(parsed.seq_tx || 0),
          settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
          leads: Array.isArray(parsed.leads) ? parsed.leads : [],
          transactions: Array.isArray(parsed.transactions) ? parsed.transactions : []
        };
        saveDisk();
      }
    } catch {
      // Fallback safely to /tmp state
    }
  }

  async function persist() {
    saveDisk();
    if (!upstashUrl || !upstashToken) return;
    try {
      await fetch(`${upstashUrl}/set/${encodeURIComponent(redisKey)}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(state)
      });
    } catch {
      // Disk / warm memory still saved
    }
  }

  loadDisk();

  function getSettings() {
    return { ...DEFAULT_SETTINGS, ...state.settings };
  }

  async function updateSettings(patch) {
    const allowed = Object.keys(DEFAULT_SETTINGS);
    for (const key of allowed) {
      if (patch[key] !== undefined) {
        let val = stripControlChars(String(patch[key]));
        if (key === 'min_amount') {
          const num = Math.max(0, parseInt(val.replace(/[^\d]/g, ''), 10) || 0);
          val = String(num);
        }
        if (key === 'transfer_prefix') {
          val = val.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16) || 'KDAI';
        }
        state.settings[key] = val;
      }
    }
    await persist();
    return getSettings();
  }

  async function createOrDedupLead(leadData) {
    const existing = state.leads.find((l) => l.event_id === leadData.event_id);
    if (existing) {
      return { dedup: true, lead: { ...existing } };
    }

    const settings = getSettings();
    const prefix = settings.transfer_prefix || 'KDAI';
    const transferContent = leadData.transfer_content || `${prefix}${leadData.phone}`;
    const nowIso = new Date().toISOString();

    state.seq_lead += 1;
    const lead = {
      id: state.seq_lead,
      event_id: leadData.event_id,
      access_code: leadData.access_code,
      course: leadData.course || settings.course_name,
      full_name: leadData.full_name,
      phone: leadData.phone,
      phone_e164: leadData.phone_e164 || '',
      email: leadData.email || '',
      company: leadData.company || '',
      training_mode: leadData.training_mode || '',
      notes: leadData.notes || '',
      crm_notes: '',
      transfer_content: transferContent,
      status: 'pending',
      paid_amount: 0,
      paid_at: null,
      sepay_tx_id: null,
      source_url: leadData.source_url || '',
      utm_source: leadData.utm_source || '',
      utm_medium: leadData.utm_medium || '',
      utm_campaign: leadData.utm_campaign || '',
      fbp: leadData.fbp || '',
      fbc: leadData.fbc || '',
      client_ip: leadData.client_ip || '',
      created_at: nowIso,
      updated_at: nowIso
    };
    state.leads.push(lead);
    await persist();
    return { dedup: false, lead: { ...lead } };
  }

  function checkLeadPayment({ phone, code, transfer_content }) {
    const phoneObj = normalizePhoneVN(phone || '');
    if (!phoneObj.valid) return { found: false, paid: false };

    const matchingPhone = state.leads
      .filter((l) => l.phone === phoneObj.local)
      .sort((a, b) => b.id - a.id);

    let row = null;
    if (code) {
      row = matchingPhone.find((l) => String(l.access_code) === String(code)) || null;
    }
    if (!row && transfer_content) {
      const target = stripControlChars(transfer_content).toUpperCase();
      row = matchingPhone.find((l) => String(l.transfer_content || '').toUpperCase() === target) || null;
    }
    if (!row) {
      row = matchingPhone[0] || null;
    }

    if (!row) return { found: false, paid: false };
    const isPaid = row.status === 'paid';
    return {
      found: true,
      paid: isPaid,
      status: isPaid ? 'success' : 'pending',
      paid_amount: row.paid_amount || 0,
      paid_at: row.paid_at || null
    };
  }

  function extractCandidatePhones(text) {
    const raw = String(text || '');
    const set = new Set();
    const matches = raw.match(/(?:\+?84|0)[0-9]{8,10}/g) || [];
    for (const m of matches) {
      const p = normalizePhoneVN(m);
      if (p.valid) set.add(p.local);
    }
    const afterPrefix = raw.match(/[A-Z]{2,8}[\s\-_.:]*([0-9]{9,10})/gi) || [];
    for (const token of afterPrefix) {
      const digits = token.replace(/[^\d]/g, '');
      if (digits.length === 9 && !digits.startsWith('0')) {
        const p = normalizePhoneVN('0' + digits);
        if (p.valid) set.add(p.local);
      } else {
        const p = normalizePhoneVN(digits);
        if (p.valid) set.add(p.local);
      }
    }
    return Array.from(set);
  }

  async function processSePayWebhook(payload) {
    const sepayId = String(payload.id != null ? payload.id : ('tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8)));
    const existing = state.transactions.find((t) => t.sepay_id === sepayId);
    if (existing) {
      return { dedup: true, transaction: { ...existing }, matched_lead_id: existing.matched_lead_id };
    }

    const settings = getSettings();
    const prefix = (settings.transfer_prefix || 'KDAI').toUpperCase();
    const minAmount = parseInt(settings.min_amount, 10) || 0;
    const configuredStk = String(settings.bank_stk || '').replace(/[^\d]/g, '');

    const gateway = stripControlChars(String(payload.gateway || settings.bank_code || 'ACB'));
    const transactionDate = stripControlChars(String(payload.transactionDate || new Date().toISOString()));
    const accountNumber = stripControlChars(String(payload.accountNumber || ''));
    const subAccount = stripControlChars(String(payload.subAccount || ''));
    const code = stripControlChars(String(payload.code || ''));
    const content = stripControlChars(String(payload.content || payload.description || ''));
    const description = stripControlChars(String(payload.description || ''));
    const transferType = stripControlChars(String(payload.transferType || 'in')).toLowerCase();
    const transferAmount = Math.max(0, Math.round(Number(payload.transferAmount) || 0));
    const accumulated = Math.round(Number(payload.accumulated) || 0);
    const referenceCode = stripControlChars(String(payload.referenceCode || ''));
    const nowIso = new Date().toISOString();

    let matchStatus = 'unmatched';
    let matchedLeadId = null;

    const accountDigits = accountNumber.replace(/[^\d]/g, '');
    const accountMatches = !configuredStk || !accountDigits || accountDigits.includes(configuredStk);

    if (transferType !== 'in' || !accountMatches) {
      matchStatus = 'ignored';
    } else {
      const combinedText = `${code} ${content} ${description}`.toUpperCase();
      const hasPrefix = combinedText.includes(prefix);
      const phones = extractCandidatePhones(combinedText);
      const sortedLeads = [...state.leads].sort((a, b) => b.id - a.id);

      let candidateLead = null;
      for (const ph of phones) {
        const row = sortedLeads.find((l) => l.phone === ph && (l.status === 'pending' || l.status === 'contacted'));
        if (row && (hasPrefix || combinedText.includes(String(row.transfer_content || '').toUpperCase()))) {
          candidateLead = row;
          break;
        }
      }
      if (!candidateLead) {
        for (const ph of phones) {
          const row = sortedLeads.find((l) => l.phone === ph && (l.status === 'pending' || l.status === 'contacted'));
          if (row) {
            candidateLead = row;
            break;
          }
        }
      }
      if (!candidateLead && hasPrefix) {
        for (const ph of phones) {
          const row = sortedLeads.find((l) => l.phone === ph);
          if (row) {
            candidateLead = row;
            break;
          }
        }
      }

      if (candidateLead && transferAmount >= minAmount) {
        matchedLeadId = candidateLead.id;
        matchStatus = 'matched';
      }
    }

    state.seq_tx += 1;
    const tx = {
      id: state.seq_tx,
      sepay_id: sepayId,
      gateway,
      transaction_date: transactionDate,
      account_number: accountNumber,
      sub_account: subAccount,
      code,
      content,
      transfer_type: transferType,
      transfer_amount: transferAmount,
      accumulated,
      reference_code: referenceCode,
      description,
      matched_lead_id: matchedLeadId,
      match_status: matchStatus,
      raw_json: JSON.stringify(payload).slice(0, 4000),
      received_at: nowIso
    };
    state.transactions.push(tx);

    if (matchedLeadId) {
      const lead = state.leads.find((l) => l.id === matchedLeadId);
      if (lead) {
        lead.status = 'paid';
        lead.paid_amount = Number(lead.paid_amount || 0) + transferAmount;
        lead.paid_at = lead.paid_at || nowIso;
        lead.sepay_tx_id = tx.id;
        lead.updated_at = nowIso;
      }
    }

    await persist();
    return { dedup: false, transaction: { ...tx }, matched_lead_id: matchedLeadId };
  }

  async function manualMatchTransaction(txId, leadId) {
    const tx = state.transactions.find((t) => t.id === Number(txId));
    const lead = state.leads.find((l) => l.id === Number(leadId));
    if (!tx) return { ok: false, error: 'Không tìm thấy giao dịch.' };
    if (!lead) return { ok: false, error: 'Không tìm thấy khách hàng Lead.' };
    if (tx.matched_lead_id && tx.matched_lead_id === lead.id) {
      return { ok: true, already: true };
    }

    const nowIso = new Date().toISOString();
    tx.matched_lead_id = lead.id;
    tx.match_status = 'manual';
    lead.status = 'paid';
    lead.paid_amount = Number(lead.paid_amount || 0) + Number(tx.transfer_amount || 0);
    lead.paid_at = lead.paid_at || nowIso;
    lead.sepay_tx_id = tx.id;
    lead.updated_at = nowIso;

    await persist();
    return { ok: true };
  }

  function getStats() {
    const totalLeads = state.leads.length;
    const pendingLeads = state.leads.filter((l) => l.status === 'pending').length;
    const contactedLeads = state.leads.filter((l) => l.status === 'contacted').length;
    const paidLeads = state.leads.filter((l) => l.status === 'paid').length;
    const cancelledLeads = state.leads.filter((l) => l.status === 'cancelled').length;
    const totalRevenue = state.leads
      .filter((l) => l.status === 'paid')
      .reduce((acc, l) => acc + Number(l.paid_amount || 0), 0);
    const totalTx = state.transactions.length;
    const unmatchedTx = state.transactions.filter((t) => t.match_status === 'unmatched' && t.transfer_type === 'in').length;
    const totalBankIn = state.transactions
      .filter((t) => t.transfer_type === 'in')
      .reduce((acc, t) => acc + Number(t.transfer_amount || 0), 0);
    const conversionRate = totalLeads > 0 ? Math.round((paidLeads / totalLeads) * 1000) / 10 : 0;

    return {
      total_leads: totalLeads,
      pending_leads: pendingLeads,
      contacted_leads: contactedLeads,
      paid_leads: paidLeads,
      cancelled_leads: cancelledLeads,
      total_revenue: totalRevenue,
      conversion_rate: conversionRate,
      total_tx: totalTx,
      unmatched_tx: unmatchedTx,
      total_bank_in: totalBankIn,
      storage_mode: persistenceMode
    };
  }

  function listLeads({ search = '', status = 'all', limit = 100, offset = 0 } = {}) {
    let rows = [...state.leads];
    if (status && status !== 'all') {
      rows = rows.filter((l) => l.status === status);
    }
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      rows = rows.filter((l) =>
        [l.full_name, l.phone, l.email, l.company, l.transfer_content]
          .some((v) => String(v || '').toLowerCase().includes(q))
      );
    }
    rows.sort((a, b) => b.id - a.id);
    const off = Math.max(0, Number(offset) || 0);
    const lim = Math.min(500, Math.max(1, Number(limit) || 100));
    return rows.slice(off, off + lim).map((r) => ({ ...r }));
  }

  async function updateLead(id, patch) {
    const existing = state.leads.find((l) => l.id === Number(id));
    if (!existing) return null;

    const validStatuses = ['pending', 'contacted', 'paid', 'cancelled'];
    existing.status = validStatuses.includes(patch.status) ? patch.status : existing.status;
    if (patch.crm_notes !== undefined) {
      existing.crm_notes = String(patch.crm_notes).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').slice(0, 2000);
    }
    if (patch.paid_amount !== undefined) {
      existing.paid_amount = Math.max(0, Math.round(Number(patch.paid_amount) || 0));
    }
    const nowIso = new Date().toISOString();
    if (existing.status === 'paid') {
      existing.paid_at = existing.paid_at || nowIso;
    }
    existing.updated_at = nowIso;

    await persist();
    return { ...existing };
  }

  async function deleteLead(id) {
    const idx = state.leads.findIndex((l) => l.id === Number(id));
    if (idx === -1) return false;
    state.leads.splice(idx, 1);
    await persist();
    return true;
  }

  function listTransactions({ status = 'all', limit = 100 } = {}) {
    let rows = [...state.transactions];
    if (status && status !== 'all') {
      rows = rows.filter((t) => t.match_status === status);
    }
    rows.sort((a, b) => b.id - a.id);
    const lim = Math.min(300, Math.max(1, Number(limit) || 100));
    return rows.slice(0, lim).map((t) => {
      const lead = t.matched_lead_id ? state.leads.find((l) => l.id === t.matched_lead_id) : null;
      return {
        ...t,
        lead_name: lead ? lead.full_name : null,
        lead_phone: lead ? lead.phone : null,
        lead_company: lead ? lead.company : null
      };
    });
  }

  return {
    persistenceMode,
    syncFromCloud,
    getSettings,
    updateSettings,
    createOrDedupLead,
    checkLeadPayment,
    processSePayWebhook,
    manualMatchTransaction,
    getStats,
    listLeads,
    updateLead,
    deleteLead,
    listTransactions
  };
}

module.exports = { initStore, DEFAULT_SETTINGS };
