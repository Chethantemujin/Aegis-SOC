const BASE_URL = "http://192.168.56.10:5000";

/* ===========================
   Dashboard APIs
=========================== */

export async function getStats() {
    const res = await fetch(`${BASE_URL}/api/stats`);
    return res.json();
}

export async function getEvents() {
    const res = await fetch(`${BASE_URL}/api/events`);
    return res.json();
}

export async function getAttackers() {
    const res = await fetch(`${BASE_URL}/api/attackers`);
    return res.json();
}

export async function getHourlyChart() {
    const res = await fetch(`${BASE_URL}/api/chart/hourly`);
    return res.json();
}


/* ===========================
   Alerts APIs
=========================== */

export async function getAlerts() {
    const res = await fetch(`${BASE_URL}/api/events`);
    return res.json();
}


/* ===========================
   Analytics APIs
=========================== */

export async function getSeverityChart() {
    const res = await fetch(`${BASE_URL}/api/chart/severity`);
    return res.json();
}

export async function getTimelineChart() {
    const res = await fetch(`${BASE_URL}/api/chart/timeline`);
    return res.json();
}

export async function getRulesChart() {
    const res = await fetch(`${BASE_URL}/api/chart/rules`);
    return res.json();
}

export async function getAgentsChart() {
    const res = await fetch(`${BASE_URL}/api/chart/agents`);
    return res.json();
}


/* ===========================
   Threat Intelligence APIs
=========================== */

export async function getThreatIntel() {
    const res = await fetch(`${BASE_URL}/api/threat-intel`);
    return res.json();
}


/* ===========================
   Health Check
=========================== */

export async function getHealth() {
    const res = await fetch(`${BASE_URL}/api/health`);
    return res.json();
}