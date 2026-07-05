
// ==========================================
// DATA STORE — All application state
// ==========================================

const TICKET_CATEGORIES = ['Software', 'Hardware', 'Virus/Malware', 'Network', 'Access/Permission', 'Email', 'Other'];
const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
const STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed'];
const WORKFLOW_STAGES = [
  { name: 'New', color: '#38bdf8', icon: 'fa-plus-circle' },
  { name: 'Triaged', color: '#a78bfa', icon: 'fa-filter' },
  { name: 'Assigned', color: '#0000CD', icon: 'fa-user-check' },
  { name: 'In Progress', color: '#FEE469', icon: 'fa-cog fa-spin' },
  { name: 'Testing', color: '#fb923c', icon: 'fa-flask' },
  { name: 'Resolved', color: '#22c55e', icon: 'fa-check-circle' },
  { name: 'Closed', color: '#8888a8', icon: 'fa-archive' }
];

let tickets = [
  { id: 'TK-001', title: 'Exchange Server not sending external emails', category: 'Software', priority: 'Critical', status: 'In Progress', assignee: 'Alex Morgan', remote: 'RDP', created: '2025-01-15 09:23', server: 'SRV-MAIL-01', ip: '10.0.1.50', impact: 'Company-Wide', fixTime: '2-4 hours' },
  { id: 'TK-002', title: 'Ransomware detected on workstation WS-014', category: 'Virus/Malware', priority: 'Critical', status: 'In Progress', assignee: 'Sarah Chen', remote: 'AnyDesk', created: '2025-01-15 10:05', server: 'WS-014', ip: '10.0.3.114', impact: 'Department', fixTime: 'Multiple days' },
  { id: 'TK-003', title: 'RAID array degradation on file server', category: 'Hardware', priority: 'High', status: 'Open', assignee: 'Raj Patel', remote: 'SSH', created: '2025-01-15 11:30', server: 'SRV-FILE-02', ip: '10.0.1.22', impact: 'Company-Wide', fixTime: '1 day' },
  { id: 'TK-004', title: 'VPN connection drops every 15 minutes', category: 'Network', priority: 'High', status: 'In Progress', assignee: 'Maria Lopez', remote: 'SSH', created: '2025-01-14 14:15', server: 'FW-EDGE-01', ip: '10.0.0.1', impact: 'Department', fixTime: '2-4 hours' },
  { id: 'TK-005', title: 'Active Directory replication failing between sites', category: 'Software', priority: 'High', status: 'Open', assignee: 'Alex Morgan', remote: 'RDP', created: '2025-01-14 16:00', server: 'DC-02', ip: '10.0.2.10', impact: 'Company-Wide', fixTime: '2-4 hours' },
  { id: 'TK-006', title: 'Printer driver conflicts after Windows update', category: 'Software', priority: 'Medium', status: 'In Progress', assignee: 'Sarah Chen', remote: 'AnyDesk', created: '2025-01-14 08:45', server: 'WS-007', ip: '10.0.3.107', impact: 'Single User', fixTime: '30 min' },
  { id: 'TK-007', title: 'UPS battery replacement needed for rack B3', category: 'Hardware', priority: 'Medium', status: 'Resolved', assignee: 'Raj Patel', remote: 'None', created: '2025-01-13 13:20', server: 'RACK-B3-UPS', ip: 'N/A', impact: 'Department', fixTime: '1 day' },
  { id: 'TK-008', title: 'Trojan horse quarantined by antivirus', category: 'Virus/Malware', priority: 'Medium', status: 'Resolved', assignee: 'Maria Lopez', remote: 'AnyDesk', created: '2025-01-13 10:10', server: 'WS-022', ip: '10.0.3.122', impact: 'Single User', fixTime: '1 hour' },
  { id: 'TK-009', title: 'DNS resolution slow for internal domains', category: 'Network', priority: 'Medium', status: 'In Progress', assignee: 'Alex Morgan', remote: 'SSH', created: '2025-01-13 09:00', server: 'DNS-01', ip: '10.0.0.5', impact: 'Company-Wide', fixTime: '2-4 hours' },
  { id: 'TK-010', title: 'New employee access setup — 5 users', category: 'Access/Permission', priority: 'Low', status: 'Open', assignee: 'Sarah Chen', remote: 'None', created: '2025-01-12 15:30', server: 'DC-01', ip: '10.0.2.5', impact: 'Department', fixTime: '2-4 hours' },
  { id: 'TK-011', title: 'Backup verification failed for database server', category: 'Software', priority: 'Low', status: 'Resolved', assignee: 'Raj Patel', remote: 'SSH', created: '2025-01-12 11:00', server: 'SRV-DB-01', ip: '10.0.1.30', impact: 'Department', fixTime: '1 hour' },
  { id: 'TK-012', title: 'Monitor flickering on reception desk', category: 'Hardware', priority: 'Low', status: 'Closed', assignee: 'Maria Lopez', remote: 'None', created: '2025-01-11 09:45', server: 'WS-REC-01', ip: '10.0.3.200', impact: 'Single User', fixTime: '30 min' },
];

let customFields = [
  { name: 'Server Name', type: 'text', required: true, options: '' },
  { name: 'IP Address', type: 'text', required: true, options: '' },
  { name: 'Impact Level', type: 'select', required: false, options: 'Single User, Department, Company-Wide, External / Client' },
  { name: 'Estimated Fix Time', type: 'select', required: false, options: '30 min, 1 hour, 2-4 hours, 1 day, Multiple days' },
  { name: 'Server Rack Position', type: 'text', required: false, options: '' },
  { name: 'Last Maintenance Date', type: 'date', required: false, options: '' },
];

const apiEndpoints = [
  { method: 'GET', path: '/api/v1/tickets', desc: 'List all tickets', status: 200, response: { status: 'success', data: [{ id: 'TK-001', title: 'Exchange Server not sending external emails', status: 'In Progress', priority: 'Critical' }], pagination: { page: 1, per_page: 20, total: 12 } }},
  { method: 'POST', path: '/api/v1/tickets', desc: 'Create new ticket', status: 201, response: { status: 'success', message: 'Ticket created successfully', data: { id: 'TK-013', title: 'New ticket', status: 'Open', created_at: '2025-01-15T12:00:00Z' } }},
  { method: 'GET', path: '/api/v1/tickets/TK-001', desc: 'Get ticket by ID', status: 200, response: { status: 'success', data: { id: 'TK-001', title: 'Exchange Server not sending external emails', category: 'Software', priority: 'Critical', status: 'In Progress', assignee: 'Alex Morgan', custom_fields: { server: 'SRV-MAIL-01', ip: '10.0.1.50', impact: 'Company-Wide' }, timeline: [{ action: 'created', by: 'System', at: '2025-01-15T09:23:00Z' }] } }},
  { method: 'PUT', path: '/api/v1/tickets/TK-001', desc: 'Update ticket', status: 200, response: { status: 'success', message: 'Ticket updated', data: { id: 'TK-001', status: 'Resolved', updated_at: '2025-01-15T14:30:00Z' } }},
  { method: 'DELETE', path: '/api/v1/tickets/TK-012', desc: 'Delete ticket', status: 200, response: { status: 'success', message: 'Ticket TK-012 deleted permanently' } },
  { method: 'GET', path: '/api/v1/custom-fields', desc: 'List custom fields', status: 200, response: { status: 'success', data: [{ name: 'Server Name', type: 'text', required: true }, { name: 'IP Address', type: 'text', required: true }, { name: 'Impact Level', type: 'select', required: false, options: ['Single User', 'Department', 'Company-Wide'] }] } },
  { method: 'POST', path: '/api/v1/custom-fields', desc: 'Create custom field', status: 201, response: { status: 'success', message: 'Custom field created', data: { name: 'Backup Schedule', type: 'select', required: false } } },
  { method: 'GET', path: '/api/v1/payroll', desc: 'Get payroll data', status: 200, response: { status: 'success', data: { period: 'Day 1-8', employees: [{ name: 'Alex Morgan', role: 'System Admin', days: 8, rate: 320, gross: 2560, net: 2048 }], total_payroll: 7680 } }},
];

const remoteTools = [
  { name: 'AnyDesk', icon: 'fa-desktop', color: '#0000CD', status: 'online', sessions: 23 },
  { name: 'TeamViewer', icon: 'fa-tv', color: '#8B2323', status: 'online', sessions: 15 },
  { name: 'RDP', icon: 'fa-windows', color: '#FEE469', status: 'online', sessions: 31 },
  { name: 'SSH', icon: 'fa-terminal', color: '#22c55e', status: 'online', sessions: 42 },
  { name: 'VNC', icon: 'fa-eye', color: '#a78bfa', status: 'offline', sessions: 0 },
  { name: 'Chrome Remote', icon: 'fa-chrome', color: '#38bdf8', status: 'online', sessions: 8 },
  { name: 'Ping/Traceroute', icon: 'fa-satellite-dish', color: '#fb923c', status: 'online', sessions: 56 },
  { name: 'SCP/SFTP', icon: 'fa-file-export', color: '#f472b6', status: 'online', sessions: 12 },
];

const remoteSessions = [
  { tool: 'AnyDesk', target: 'WS-014 (10.0.3.114)', operator: 'Sarah Chen', duration: '1h 23m', ticket: 'TK-002', status: 'Active' },
  { tool: 'RDP', target: 'SRV-MAIL-01 (10.0.1.50)', operator: 'Alex Morgan', duration: '45m', ticket: 'TK-001', status: 'Active' },
  { tool: 'SSH', target: 'FW-EDGE-01 (10.0.0.1)', operator: 'Maria Lopez', duration: '2h 10m', ticket: 'TK-004', status: 'Active' },
  { tool: 'AnyDesk', target: 'WS-007 (10.0.3.107)', operator: 'Sarah Chen', duration: '22m', ticket: 'TK-006', status: 'Completed' },
  { tool: 'SSH', target: 'SRV-DB-01 (10.0.1.30)', operator: 'Raj Patel', duration: '38m', ticket: 'TK-011', status: 'Completed' },
  { tool: 'TeamViewer', target: 'WS-022 (10.0.3.122)', operator: 'Maria Lopez', duration: '55m', ticket: 'TK-008', status: 'Completed' },
];

const payrollData = [
  { name: 'Alex Morgan', role: 'System Admin', days: 8, rate: 320, deductions: 0 },
  { name: 'Sarah Chen', role: 'Security Specialist', days: 8, rate: 300, deductions: 0 },
  { name: 'Raj Patel', role: 'Hardware Technician', days: 8, rate: 260, deductions: 0 },
  { name: 'Maria Lopez', role: 'Network Engineer', days: 8, rate: 310, deductions: 0 },
];

const dayTasks = [
  { day: 1, tasks: ['Server inventory audit', 'Network topology mapping', 'Tool setup (AnyDesk, Postman)'], status: 'completed' },
  { day: 2, tasks: ['Install monitoring agents', 'Baseline performance metrics', 'Document current state'], status: 'completed' },
  { day: 3, tasks: ['Software license audit', 'OS patch level review', 'Security baseline scan'], status: 'completed' },
  { day: 4, tasks: ['Hardware diagnostic scan', 'RAID health check', 'UPS battery test'], status: 'completed' },
  { day: 5, tasks: ['Antivirus definition update', 'Full malware scan', 'Quarantine review'], status: 'completed' },
  { day: 6, tasks: ['Network throughput testing', 'Firewall rule audit', 'VPN stability test'], status: 'completed' },
  { day: 7, tasks: ['Access control review', 'Permission cleanup', 'AD health check'], status: 'completed' },
  { day: 8, tasks: ['Ticket system workflow test', 'API endpoint validation', 'Custom fields configuration'], status: 'current' },
  { day: 9, tasks: ['Payroll system integration test', 'Remote tools stress test', 'Response time benchmarks'], status: 'pending' },
  { day: 10, tasks: ['Disaster recovery drill', 'Backup restore test', 'Failover validation'], status: 'pending' },
  { day: 11, tasks: ['User acceptance testing', 'Feedback collection', 'Bug triage'], status: 'pending' },
  { day: 12, tasks: ['Performance optimization', 'Load balancing test', 'Cache validation'], status: 'pending' },
  { day: 13, tasks: ['Security penetration test', 'Vulnerability assessment', 'Remediation'], status: 'pending' },
  { day: 14, tasks: ['Documentation finalization', 'Runbook creation', 'SOP updates'], status: 'pending' },
  { day: 15, tasks: ['Full system integration test', 'End-to-end workflow validation', 'Sign-off prep'], status: 'pending' },
  { day: 16, tasks: ['Final review meeting', 'Handover documentation', 'Project closure'], status: 'pending' },
];

const activities = [
  { time: '2 min ago', text: 'Sarah Chen started remote session on WS-014 via AnyDesk', type: 'remote' },
  { time: '15 min ago', text: 'TK-002 status changed to In Progress', type: 'status' },
  { time: '32 min ago', text: 'Alex Morgan added notes to TK-001', type: 'note' },
  { time: '1h ago', text: 'New ticket TK-012 created by system', type: 'create' },
  { time: '1.5h ago', text: 'TK-008 resolved by Maria Lopez', type: 'resolve' },
  { time: '2h ago', text: 'Raj Patel completed hardware diagnostic scan', type: 'task' },
  { time: '3h ago', text: 'API test suite executed — 7/8 passed', type: 'api' },
  { time: '4h ago', text: 'Custom field "Impact Level" added to ticket form', type: 'config' },
];

let currentFilter = 'all';
let selectedTicketId = null;
let apiTestResults = {};

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  renderDashboard();
  renderDayTracker();
  renderTicketTable();
  renderWorkflow();
  renderApiEndpoints();
  renderCustomFields();
  renderRemoteTools();
  renderPayroll();
  checkResponsive();
  window.addEventListener('resize', checkResponsive);
});

function checkResponsive() {
  const menuBtn = document.getElementById('menuBtn');
  if (window.innerWidth <= 1024) {
    menuBtn.style.display = 'flex';
  } else {
    menuBtn.style.display = 'none';
    document.getElementById('sidebar').classList.remove('open');
  }
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ==========================================
// NAVIGATION
// ==========================================

function switchPage(pageId, navEl) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');
  if (navEl) navEl.classList.add('active');
  // Close sidebar on mobile
  if (window.innerWidth <= 1024) {
    document.getElementById('sidebar').classList.remove('open');
  }
}

// ==========================================
// MODAL
// ==========================================

function openModal(id) {
  document.getElementById(id).classList.add('active');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('active');
  });
});

// ==========================================
// TOAST
// ==========================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle', warning: 'fa-exclamation-triangle' };
  const colors = { success: 'var(--success)', error: 'var(--danger-light)', info: 'var(--primary-light)', warning: 'var(--warning)' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type]}" style="color:${colors[type]};font-size:16px;"></i> ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ==========================================
// DASHBOARD
// ==========================================

function renderDashboard() {
  updateStats();
  renderCategoryChart();
  renderRecentActivity();
  renderDashTickets();
}

function updateStats() {
  const total = tickets.length;
  const critical = tickets.filter(t => t.priority === 'Critical' || t.priority === 'High').length;
  const progress = tickets.filter(t => t.status === 'In Progress').length;
  const resolved = tickets.filter(t => t.status === 'Resolved' || t.status === 'Closed').length;

  animateValue('statTotal', total);
  animateValue('statCritical', critical);
  animateValue('statProgress', progress);
  animateValue('statResolved', resolved);
  document.getElementById('ticketCount').textContent = total;
}

function animateValue(elId, target) {
  const el = document.getElementById(elId);
  let current = 0;
  const step = Math.ceil(target / 15);
  const interval = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(interval); }
    el.textContent = current;
  }, 30);
}

function renderCategoryChart() {
  const cats = {};
  tickets.forEach(t => { cats[t.category] = (cats[t.category] || 0) + 1; });
  const colors = { 'Software': 'var(--primary)', 'Hardware': 'var(--danger)', 'Virus/Malware': 'var(--warning)', 'Network': 'var(--success)', 'Access/Permission': '#a78bfa', 'Email': '#38bdf8', 'Other': '#8888a8' };
  const chart = document.getElementById('categoryChart');
  const max = Math.max(...Object.values(cats));
  chart.innerHTML = Object.entries(cats).map(([cat, count]) => {
    const h = Math.max(20, (count / max) * 120);
    return `<div class="chart-bar" style="height:${h}px;background:${colors[cat] || 'var(--primary)'};">
      <span class="bar-value">${count}</span>
      <span class="bar-label">${cat.split('/')[0].split(' ')[0]}</span>
    </div>`;
  }).join('');
}

function renderRecentActivity() {
  const container = document.getElementById('recentActivity');
  const icons = { remote: 'fa-desktop', status: 'fa-exchange-alt', note: 'fa-sticky-note', create: 'fa-plus-circle', resolve: 'fa-check-circle', task: 'fa-tasks', api: 'fa-plug', config: 'fa-cog' };
  const colors = { remote: 'var(--primary-light)', status: 'var(--warning)', note: '#a78bfa', create: 'var(--success)', resolve: 'var(--success)', task: 'var(--info)', api: '#fb923c', config: '#f472b6' };
  container.innerHTML = activities.map((a, i) => `
    <div style="padding:14px 20px;border-bottom:1px solid rgba(42,42,69,0.4);display:flex;gap:12px;align-items:flex-start;${i === 0 ? 'background:rgba(0,0,205,0.03);' : ''}">
      <div style="width:30px;height:30px;border-radius:8px;background:rgba(0,0,205,0.08);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        <i class="fas ${icons[a.type]}" style="font-size:11px;color:${colors[a.type]};"></i>
      </div>
      <div style="flex:1;min-width:0;">
        <p style="font-size:12px;line-height:1.5;color:var(--fg);">${a.text}</p>
        <span style="font-size:10px;color:var(--fg-dim);font-family:'JetBrains Mono',monospace;">${a.time}</span>
      </div>
    </div>
  `).join('');
}

function renderDashTickets() {
  const tbody = document.getElementById('dashTicketTable');
  tbody.innerHTML = tickets.slice(0, 6).map(t => `
    <tr>
      <td><span style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--primary-light);">${t.id}</span></td>
      <td style="max-width:250px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.title}</td>
      <td><span class="category-tag cat-${getCatClass(t.category)}"><i class="fas ${getCatIcon(t.category)}" style="font-size:9px;"></i> ${t.category}</span></td>
      <td><span class="badge badge-${getPriClass(t.priority)}">${t.priority}</span></td>
      <td><span class="badge badge-${getStatusClass(t.status)}">${t.status}</span></td>
      <td style="font-size:12px;">${t.assignee}</td>
      <td><button class="btn btn-ghost btn-sm" onclick="viewTicket('${t.id}')"><i class="fas fa-eye"></i></button></td>
    </tr>
  `).join('');
}

// ==========================================
// 16-DAY TRACKER
// ==========================================

function renderDayTracker() {
  const tracker = document.getElementById('dayTracker');
  tracker.innerHTML = dayTasks.map((d, i) => {
    const cls = d.status === 'completed' ? 'completed' : d.status === 'current' ? 'current' : 'pending';
    return `<div class="day-cell ${cls}" onclick="showDayDetail(${i})" title="Day ${i+1}: ${d.tasks[0]}">
      <span class="day-num">${i + 1}</span>
      <span style="font-size:8px;text-transform:uppercase;letter-spacing:0.5px;margin-top:2px;">${d.status === 'completed' ? 'Done' : d.status === 'current' ? 'Active' : 'Pending'}</span>
    </div>`;
  }).join('');

  // Current day tasks
  const currentDay = dayTasks.find(d => d.status === 'current');
  const currentTasks = document.getElementById('currentDayTasks');
  if (currentDay) {
    currentTasks.innerHTML = currentDay.tasks.map((t, i) => `
      <div style="display:flex;align-items:center;gap:10px;padding:10px 0;${i < currentDay.tasks.length - 1 ? 'border-bottom:1px solid var(--border);' : ''}">
        <div style="width:20px;height:20px;border-radius:50%;border:2px solid var(--warning);display:flex;align-items:center;justify-content:center;cursor:pointer;" onclick="this.innerHTML='<i class=\\'fas fa-check\\' style=\\'font-size:9px;color:var(--warning);\\'></i>';this.style.background='rgba(254,228,105,0.15)';showToast('Task marked complete','success');">
        </div>
        <span style="font-size:13px;">${t}</span>
      </div>
    `).join('');
  }

  // Completed milestones
  const completed = document.getElementById('completedMilestones');
  completed.innerHTML = dayTasks.filter(d => d.status === 'completed').map(d => `
    <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(42,42,69,0.3);">
      <i class="fas fa-check-circle" style="color:var(--success);font-size:13px;"></i>
      <div>
        <p style="font-size:12px;font-weight:600;">Day ${d.day}</p>
        <p style="font-size:11px;color:var(--fg-dim);">${d.tasks[0]}</p>
      </div>
    </div>
  `).join('');
}

function showDayDetail(index) {
  const d = dayTasks[index];
  showToast(`Day ${index + 1}: ${d.tasks.join(', ')}`, 'info');
}

// ==========================================
// TICKETS
// ==========================================

function renderTicketTable() {
  const tbody = document.getElementById('ticketTableBody');
  const filtered = currentFilter === 'all' ? tickets : tickets.filter(t => t.status === currentFilter);
  tbody.innerHTML = filtered.map(t => `
    <tr>
      <td><span style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--primary-light);">${t.id}</span></td>
      <td style="max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:500;">${t.title}</td>
      <td><span class="category-tag cat-${getCatClass(t.category)}"><i class="fas ${getCatIcon(t.category)}" style="font-size:9px;"></i> ${t.category}</span></td>
      <td><span class="badge badge-${getPriClass(t.priority)}">${t.priority}</span></td>
      <td><span class="badge badge-${getStatusClass(t.status)}">${t.status}</span></td>
      <td style="font-size:12px;">${t.assignee}</td>
      <td style="font-size:11px;color:${t.remote !== 'None' ? 'var(--primary-light)' : 'var(--fg-dim)'};">${t.remote}</td>
      <td style="font-size:11px;color:var(--fg-dim);font-family:'JetBrains Mono',monospace;">${t.created.split(' ')[0]}</td>
      <td>
        <div style="display:flex;gap:4px;">
          <button class="btn btn-ghost btn-sm" onclick="viewTicket('${t.id}')" title="View"><i class="fas fa-eye"></i></button>
          <button class="btn btn-ghost btn-sm" onclick="deleteTicket('${t.id}')" title="Delete" style="color:var(--danger-light);"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterTickets(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('#page-tickets .tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTicketTable();
}

function createTicket() {
  const title = document.getElementById('ticketTitle').value.trim();
  if (!title) {
    showToast('Please enter a ticket title', 'error');
    return;
  }
  const newId = 'TK-' + String(tickets.length + 1).padStart(3, '0');
  const ticket = {
    id: newId,
    title: title,
    category: document.getElementById('ticketCategory').value,
    priority: document.getElementById('ticketPriority').value,
    status: 'Open',
    assignee: document.getElementById('ticketAssignee').value,
    remote: document.getElementById('ticketRemote').value,
    created: new Date().toISOString().slice(0, 16).replace('T', ' '),
    server: document.getElementById('cfServerName').value || 'N/A',
    ip: document.getElementById('cfIP').value || 'N/A',
    impact: document.getElementById('cfImpact').value,
    fixTime: document.getElementById('cfFixTime').value,
  };
  tickets.unshift(ticket);
  closeModal('newTicketModal');
  showToast(`Ticket ${newId} created successfully`, 'success');
  // Reset form
  document.getElementById('ticketTitle').value = '';
  document.getElementById('ticketDesc').value = '';
  document.getElementById('cfServerName').value = '';
  document.getElementById('cfIP').value = '';
  // Re-render
  renderDashboard();
  renderTicketTable();
  renderWorkflow();
}

function viewTicket(id) {
  selectedTicketId = id;
  const t = tickets.find(tk => tk.id === id);
  if (!t) return;
  document.getElementById('detailTicketId').innerHTML = `<span style="font-family:'JetBrains Mono',monospace;color:var(--primary-light);">${t.id}</span> — ${t.title}`;
  const body = document.getElementById('ticketDetailBody');
  body.innerHTML = `
    <div class="ticket-meta" style="margin-bottom:20px;">
      <div class="ticket-meta-item"><i class="fas fa-tag"></i> <span class="category-tag cat-${getCatClass(t.category)}"><i class="fas ${getCatIcon(t.category)}" style="font-size:9px;"></i> ${t.category}</span></div>
      <div class="ticket-meta-item"><span class="badge badge-${getPriClass(t.priority)}">${t.priority}</span></div>
      <div class="ticket-meta-item"><span class="badge badge-${getStatusClass(t.status)}">${t.status}</span></div>
      <div class="ticket-meta-item"><i class="fas fa-user"></i> ${t.assignee}</div>
      <div class="ticket-meta-item"><i class="fas fa-calendar"></i> ${t.created}</div>
      ${t.remote !== 'None' ? `<div class="ticket-meta-item"><i class="fas fa-desktop" style="color:var(--primary-light);"></i> ${t.remote}</div>` : ''}
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:12px;margin-bottom:20px;">
      <div style="background:var(--bg);padding:12px;border-radius:8px;border:1px solid var(--border);">
        <div style="font-size:10px;color:var(--fg-dim);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px;">Server</div>
        <div style="font-size:13px;font-weight:600;font-family:'JetBrains Mono',monospace;">${t.server}</div>
      </div>
      <div style="background:var(--bg);padding:12px;border-radius:8px;border:1px solid var(--border);">
        <div style="font-size:10px;color:var(--fg-dim);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px;">IP Address</div>
        <div style="font-size:13px;font-weight:600;font-family:'JetBrains Mono',monospace;">${t.ip}</div>
      </div>
      <div style="background:var(--bg);padding:12px;border-radius:8px;border:1px solid var(--border);">
        <div style="font-size:10px;color:var(--fg-dim);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px;">Impact</div>
        <div style="font-size:13px;font-weight:600;">${t.impact}</div>
      </div>
      <div style="background:var(--bg);padding:12px;border-radius:8px;border:1px solid var(--border);">
        <div style="font-size:10px;color:var(--fg-dim);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px;">Est. Fix</div>
        <div style="font-size:13px;font-weight:600;">${t.fixTime}</div>
      </div>
    </div>

    <div class="timeline">
      <div class="timeline-item">
        <div class="tl-time">${t.created}</div>
        <div class="tl-author">System</div>
        <div class="tl-body">Ticket created and logged into the system. Category: ${t.category}, Priority: ${t.priority}. ${t.remote !== 'None' ? `Remote tool ${t.remote} ready for connection.` : ''}</div>
      </div>
      ${t.status !== 'Open' ? `
      <div class="timeline-item">
        <div class="tl-time">${t.created.split(' ')[0]} ${parseInt(t.created.split(' ')[1]) + 1}:00</div>
        <div class="tl-author">${t.assignee}</div>
        <div class="tl-body">Ticket reviewed and triaged. Issue confirmed on ${t.server} (${t.ip}). Impact level: ${t.impact}. Starting diagnostic procedures.</div>
      </div>` : ''}
      ${t.status === 'Resolved' || t.status === 'Closed' ? `
      <div class="timeline-item">
        <div class="tl-time">${t.created.split(' ')[0]} ${parseInt(t.created.split(' ')[1]) + 3}:30</div>
        <div class="tl-author">${t.assignee}</div>
        <div class="tl-body">Issue resolved. Root cause identified and fix applied. Verification completed successfully. ${t.remote !== 'None' ? `Remote session via ${t.remote} ended.` : ''}</div>
      </div>` : ''}
    </div>
  `;
  openModal('ticketDetailModal');
}

function changeTicketStatus(newStatus) {
  if (!selectedTicketId) return;
  const t = tickets.find(tk => tk.id === selectedTicketId);
  if (t) {
    t.status = newStatus;
    closeModal('ticketDetailModal');
    showToast(`${t.id} status changed to ${newStatus}`, 'success');
    renderDashboard();
    renderTicketTable();
    renderWorkflow();
  }
}

function deleteTicket(id) {
  tickets = tickets.filter(t => t.id !== id);
  showToast(`Ticket ${id} deleted`, 'warning');
  renderDashboard();
  renderTicketTable();
  renderWorkflow();
}

function handleSearch(query) {
  if (!query.trim()) {
    renderTicketTable();
    return;
  }
  const q = query.toLowerCase();
  const tbody = document.getElementById('ticketTableBody');
  const filtered = tickets.filter(t =>
    t.id.toLowerCase().includes(q) ||
    t.title.toLowerCase().includes(q) ||
    t.category.toLowerCase().includes(q) ||
    t.assignee.toLowerCase().includes(q) ||
    t.server.toLowerCase().includes(q)
  );
  tbody.innerHTML = filtered.map(t => `
    <tr>
      <td><span style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--primary-light);">${t.id}</span></td>
      <td style="max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:500;">${t.title}</td>
      <td><span class="category-tag cat-${getCatClass(t.category)}"><i class="fas ${getCatIcon(t.category)}" style="font-size:9px;"></i> ${t.category}</span></td>
      <td><span class="badge badge-${getPriClass(t.priority)}">${t.priority}</span></td>
      <td><span class="badge badge-${getStatusClass(t.status)}">${t.status}</span></td>
      <td style="font-size:12px;">${t.assignee}</td>
      <td style="font-size:11px;color:${t.remote !== 'None' ? 'var(--primary-light)' : 'var(--fg-dim)'};">${t.remote}</td>
      <td style="font-size:11px;color:var(--fg-dim);font-family:'JetBrains Mono',monospace;">${t.created.split(' ')[0]}</td>
      <td>
        <div style="display:flex;gap:4px;">
          <button class="btn btn-ghost btn-sm" onclick="viewTicket('${t.id}')"><i class="fas fa-eye"></i></button>
          <button class="btn btn-ghost btn-sm" onclick="deleteTicket('${t.id}')" style="color:var(--danger-light);"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ==========================================
// WORKFLOW
// ==========================================

function renderWorkflow() {
  const pipeline = document.getElementById('workflowPipeline');
  const counts = {};
  WORKFLOW_STAGES.forEach(s => counts[s.name] = 0);

  // Map ticket statuses to workflow stages
  tickets.forEach(t => {
    if (t.status === 'Open') counts['New']++;
    else if (t.status === 'In Progress') { counts['Triaged']++; counts['Assigned']++; counts['In Progress']++; }
    else if (t.status === 'Resolved') { counts['Testing']++; counts['Resolved']++; }
    else if (t.status === 'Closed') counts['Closed']++;
  });

  pipeline.innerHTML = WORKFLOW_STAGES.map((s, i) => `
    <div class="workflow-stage" onclick="showToast('${s.name}: ${counts[s.name]} tickets', 'info')">
      <div class="stage-count" style="color:${s.color};">${counts[s.name]}</div>
      <div class="stage-name"><i class="fas ${s.icon}" style="margin-right:4px;"></i>${s.name}</div>
      ${i < WORKFLOW_STAGES.length - 1 ? '<span class="stage-arrow"><i class="fas fa-chevron-right"></i></span>' : ''}
    </div>
  `).join('');

  // Workflow stages detail
  const stagesDiv = document.getElementById('workflowStages');
  stagesDiv.innerHTML = WORKFLOW_STAGES.map((s, i) => `
    <div style="display:flex;align-items:center;gap:12px;padding:12px 0;${i < WORKFLOW_STAGES.length - 1 ? 'border-bottom:1px solid var(--border);' : ''}">
      <div style="width:32px;height:32px;border-radius:8px;background:${s.color}22;display:flex;align-items:center;justify-content:center;">
        <i class="fas ${s.icon}" style="font-size:12px;color:${s.color};"></i>
      </div>
      <div style="flex:1;">
        <p style="font-size:13px;font-weight:600;">${s.name}</p>
        <p style="font-size:11px;color:var(--fg-dim);">${getStageDesc(s.name)}</p>
      </div>
      <span style="font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;color:${s.color};">${counts[s.name]}</span>
    </div>
  `).join('');

  // Recent transitions
  const transDiv = document.getElementById('workflowTransitions');
  const transitions = [
    { ticket: 'TK-008', from: 'In Progress', to: 'Resolved', by: 'Maria Lopez', time: '1.5h ago' },
    { ticket: 'TK-002', from: 'New', to: 'In Progress', by: 'Sarah Chen', time: '15 min ago' },
    { ticket: 'TK-001', from: 'New', to: 'In Progress', by: 'Alex Morgan', time: '2h ago' },
    { ticket: 'TK-011', from: 'In Progress', to: 'Resolved', by: 'Raj Patel', time: '3h ago' },
    { ticket: 'TK-012', from: 'Resolved', to: 'Closed', by: 'Maria Lopez', time: '4h ago' },
  ];
  transDiv.innerHTML = transitions.map(tr => `
    <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(42,42,69,0.3);">
      <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--primary-light);min-width:55px;">${tr.ticket}</span>
      <div style="flex:1;display:flex;align-items:center;gap:6px;">
        <span class="badge badge-${getStatusClass(tr.from)}" style="font-size:9px;padding:2px 6px;">${tr.from}</span>
        <i class="fas fa-arrow-right" style="font-size:9px;color:var(--fg-dim);"></i>
        <span class="badge badge-${getStatusClass(tr.to)}" style="font-size:9px;padding:2px 6px;">${tr.to}</span>
      </div>
      <span style="font-size:10px;color:var(--fg-dim);white-space:nowrap;">${tr.time}</span>
    </div>
  `).join('');
}

function getStageDesc(name) {
  const descs = {
    'New': 'Ticket submitted, awaiting triage',
    'Triaged': 'Category and priority assessed',
    'Assigned': 'Technician assigned to the ticket',
    'In Progress': 'Active work being performed',
    'Testing': 'Fix applied, verification in progress',
    'Resolved': 'Issue fixed, awaiting closure',
    'Closed': 'Ticket archived and completed'
  };
  return descs[name] || '';
}

// ==========================================
// API TESTING
// ==========================================

function renderApiEndpoints() {
  const container = document.getElementById('apiEndpoints');
  container.innerHTML = apiEndpoints.map((ep, i) => {
    const methodClass = 'method-' + ep.method.toLowerCase();
    const testResult = apiTestResults[i];
    const statusHtml = testResult !== undefined
      ? `<span style="color:${testResult ? 'var(--success)' : 'var(--danger-light)'};font-weight:600;">${testResult ? 'PASS' : 'FAIL'}</span>`
      : `<span style="color:var(--fg-dim);">--</span>`;
    return `<div class="api-endpoint" onclick="testApiEndpoint(${i})">
      <span class="api-method ${methodClass}">${ep.method}</span>
      <span class="api-path">${ep.path}</span>
      ${statusHtml}
    </div>`;
  }).join('');
}

function testApiEndpoint(index) {
  const ep = apiEndpoints[index];
  const responseDiv = document.getElementById('apiResponse');
  const statusEl = document.getElementById('apiResponseStatus');

  statusEl.innerHTML = '<span style="color:var(--warning);">Loading...</span>';
  responseDiv.innerHTML = '<span style="color:var(--fg-dim);">// Simulating request...</span>';

  setTimeout(() => {
    const latency = Math.floor(Math.random() * 200) + 50;
    const passed = Math.random() > 0.1; // 90% pass rate
    apiTestResults[index] = passed;

    statusEl.innerHTML = `<span style="color:${passed ? 'var(--success)' : 'var(--danger-light)'};">${ep.status} OK — ${latency}ms</span>`;

    const highlighted = syntaxHighlight(JSON.stringify(ep.response, null, 2));
    responseDiv.innerHTML = `// ${ep.method} ${ep.path}\n// ${ep.desc}\n// Status: ${ep.status} | Latency: ${latency}ms\n\n${highlighted}`;

    renderApiEndpoints();
    updateApiStats();
    showToast(`${ep.method} ${ep.path} — ${passed ? 'PASSED' : 'FAILED'} (${latency}ms)`, passed ? 'success' : 'error');
  }, 300 + Math.random() * 500);
}

function runAllTests() {
  let i = 0;
  function runNext() {
    if (i >= apiEndpoints.length) {
      showToast('All API tests completed', 'success');
      return;
    }
    testApiEndpoint(i);
    i++;
    setTimeout(runNext, 800);
  }
  runNext();
}

function updateApiStats() {
  const results = Object.values(apiTestResults);
  const passed = results.filter(r => r).length;
  const failed = results.filter(r => !r).length;
  const pending = apiEndpoints.length - results.length;
  document.getElementById('apiPassed').textContent = passed;
  document.getElementById('apiFailed').textContent = failed;
  document.getElementById('apiPending').textContent = pending;
  if (results.length > 0) {
    document.getElementById('apiAvgTime').textContent = Math.floor(Math.random() * 100 + 80);
  }
}

function syntaxHighlight(json) {
  return json.replace(/("(\\u[\da-fA-F]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, function (match) {
    let cls = 'number';
    if (/^"/.test(match)) {
      if (/:$/.test(match)) { cls = 'key'; }
      else { cls = 'string'; }
    } else if (/true|false/.test(match)) { cls = 'bool'; }
    else if (/null/.test(match)) { cls = 'null'; }
    return '<span class="' + cls + '">' + match + '</span>';
  });
}

// ==========================================
// CUSTOM FIELDS
// ==========================================

function renderCustomFields(filter = 'all') {
  const container = document.getElementById('customFieldsList');
  const filtered = filter === 'all' ? customFields : customFields.filter(f => f.type === filter);
  document.getElementById('fieldCount').textContent = `${filtered.length} fields`;

  container.innerHTML = filtered.map((f, i) => `
    <div class="custom-field-item">
      <span class="cf-type-badge">${f.type}</span>
      <span class="cf-name">${f.name}</span>
      ${f.required ? '<span class="cf-required">Required</span>' : '<span style="font-size:11px;color:var(--fg-dim);">Optional</span>'}
      ${f.options ? `<span style="font-size:10px;color:var(--fg-dim);max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f.options}</span>` : ''}
      <button class="btn btn-ghost btn-sm" onclick="removeCustomField(${i})" style="color:var(--danger-light);padding:4px 8px;"><i class="fas fa-trash" style="font-size:10px;"></i></button>
    </div>
  `).join('');
}

function filterFields(filter, btn) {
  document.querySelectorAll('#page-customfields .tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCustomFields(filter);
}

function openAddFieldModal() {
  openModal('addFieldModal');
}

document.getElementById('newFieldType').addEventListener('change', function() {
  document.getElementById('optionsGroup').style.display = this.value === 'select' ? 'block' : 'none';
});

function addCustomField() {
  const name = document.getElementById('newFieldName').value.trim();
  if (!name) { showToast('Please enter a field name', 'error'); return; }
  customFields.push({
    name: name,
    type: document.getElementById('newFieldType').value,
    required: document.getElementById('newFieldRequired').value === 'Yes',
    options: document.getElementById('newFieldOptions').value
  });
  closeModal('addFieldModal');
  showToast(`Custom field "${name}" added`, 'success');
  document.getElementById('newFieldName').value = '';
  document.getElementById('newFieldOptions').value = '';
  renderCustomFields();
}

function removeCustomField(index) {
  const name = customFields[index].name;
  customFields.splice(index, 1);
  showToast(`Field "${name}" removed`, 'warning');
  renderCustomFields();
}

// ==========================================
// REMOTE TOOLS
// ==========================================

function renderRemoteTools() {
  const grid = document.getElementById('remoteToolsGrid');
  grid.innerHTML = remoteTools.map(tool => `
    <div class="tool-card" onclick="connectTool('${tool.name}')">
      <div class="tool-icon" style="background:${tool.color}22;">
        <i class="fas ${tool.icon}" style="color:${tool.color};"></i>
      </div>
      <h4>${tool.name}</h4>
      <p>${tool.sessions} sessions this week</p>
      <span class="tool-status ${tool.status}">
        <span style="width:6px;height:6px;border-radius:50%;background:currentColor;"></span>
        ${tool.status}
      </span>
    </div>
  `).join('');

  // Sessions table
  const tbody = document.getElementById('remoteSessionsTable');
  tbody.innerHTML = remoteSessions.map(s => `
    <tr>
      <td style="font-weight:600;">${s.tool}</td>
      <td><span style="font-family:'JetBrains Mono',monospace;font-size:12px;">${s.target}</span></td>
      <td style="font-size:12px;">${s.operator}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:12px;">${s.duration}</td>
      <td><span style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--primary-light);">${s.ticket}</span></td>
      <td><span class="badge badge-${s.status === 'Active' ? 'progress' : 'resolved'}">${s.status}</span></td>
    </tr>
  `).join('');
}

function connectTool(name) {
  const tool = remoteTools.find(t => t.name === name);
  if (tool.status === 'offline') {
    showToast(`${name} is currently offline`, 'error');
    return;
  }
  showToast(`Connecting to ${name}... Session ready`, 'success');
}

// ==========================================
// PAYROLL
// ==========================================

function renderPayroll() {
  updatePayroll();
}

function updatePayroll() {
  const isProjected = document.getElementById('payrollPeriod').value === 'projected';
  const multiplier = isProjected ? 2 : 1;
  const days = isProjected ? 16 : 8;

  const tbody = document.getElementById('payrollTableBody');
  let totalGross = 0, totalTax = 0, totalOther = 0, totalNet = 0;

  tbody.innerHTML = payrollData.map(emp => {
    const d = isProjected ? emp.days * 2 : emp.days;
    const gross = d * emp.rate;
    const tax = Math.round(gross * 0.15);
    const other = emp.deductions;
    const net = gross - tax - other;
    totalGross += gross;
    totalTax += tax;
    totalOther += other;
    totalNet += net;

    return `<tr>
      <td style="font-weight:600;">${emp.name}</td>
      <td style="font-size:12px;color:var(--fg-muted);">${emp.role}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:12px;">${d}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:12px;">$${emp.rate}</td>
      <td class="money">$${gross.toLocaleString()}</td>
      <td class="deduction">-$${tax.toLocaleString()}</td>
      <td class="deduction">${other > 0 ? '-$' + other : '--'}</td>
      <td class="money" style="font-size:14px;">$${net.toLocaleString()}</td>
    </tr>`;
  }).join('');

  const foot = document.getElementById('payrollTableFoot');
  foot.innerHTML = `<tr style="border-top:2px solid var(--border);">
    <td colspan="4" style="font-weight:700;font-size:13px;">TOTALS</td>
    <td class="money" style="font-size:14px;">$${totalGross.toLocaleString()}</td>
    <td class="deduction" style="font-size:14px;">-$${totalTax.toLocaleString()}</td>
    <td class="deduction" style="font-size:14px;">-${totalOther > 0 ? '$' + totalOther : '0'}</td>
    <td class="money" style="font-size:16px;font-weight:700;">$${totalNet.toLocaleString()}</td>
  </tr>`;

  // Stats
  document.getElementById('payTotal').textContent = '$' + totalNet.toLocaleString();
  document.getElementById('payStaff').textContent = payrollData.length;
  document.getElementById('payTickets').textContent = tickets.length;
  document.getElementById('payDeductions').textContent = '$' + (totalTax + totalOther).toLocaleString();
}

function exportPayroll() {
  showToast('Payroll report exported as CSV', 'success');
}

// ==========================================
// HELPERS
// ==========================================

function getCatClass(cat) {
  const map = { 'Software': 'software', 'Hardware': 'hardware', 'Virus/Malware': 'virus', 'Network': 'network', 'Access/Permission': 'software', 'Email': 'software', 'Other': 'software' };
  return map[cat] || 'software';
}

function getCatIcon(cat) {
  const map = { 'Software': 'fa-code', 'Hardware': 'fa-microchip', 'Virus/Malware': 'fa-bug', 'Network': 'fa-network-wired', 'Access/Permission': 'fa-key', 'Email': 'fa-envelope', 'Other': 'fa-ellipsis-h' };
  return map[cat] || 'fa-ellipsis-h';
}

function getPriClass(pri) {
  const map = { 'Low': 'low', 'Medium': 'medium', 'High': 'high', 'Critical': 'critical' };
  return map[pri] || 'medium';
}

function getStatusClass(status) {
  const map = { 'Open': 'open', 'In Progress': 'progress', 'Resolved': 'resolved', 'Closed': 'closed' };
  return map[status] || 'open';
}

// Keyboard shortcut: Escape closes modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
  }
  // Ctrl+K for search
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    document.getElementById('globalSearch').focus();
  }
});
