// -----------------------------
// LOAD DATA
// -----------------------------
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    renderKPIs(data.kpis);
    renderSentimentTrend(data.sentimentOverTime);
    renderTrends(data.topTrends);
    renderComplaints(data.complaints);
    renderInsights(data.insights);
    renderCrisis(data.crisis);
    renderBI(data.bi);
  });

// -----------------------------
// PAGE NAVIGATION
// -----------------------------
function navigate(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelector(`#page-${page}`).classList.add("active");

  document.querySelectorAll(".menu li").forEach(li => li.classList.remove("active"));
  event.target.classList.add("active");
}

function openSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

// -----------------------------
// RENDER KPIs
// -----------------------------
function renderKPIs(kpis) {
  const grid = document.getElementById("kpiGrid");
  grid.innerHTML = `
    <div class="kpi-card"><p>Total Posts</p><h3>${kpis.totalPosts}</h3></div>
    <div class="kpi-card"><p>Positive</p><h3>${(kpis.positiveRate * 100).toFixed(1)}%</h3></div>
    <div class="kpi-card"><p>Negative</p><h3>${(kpis.negativeRate * 100).toFixed(1)}%</h3></div>
    <div class="kpi-card"><p>Neutral</p><h3>${(kpis.neutralRate * 100).toFixed(1)}%</h3></div>
    <div class="kpi-card"><p>Active Complaints</p><h3>${kpis.activeComplaints}</h3></div>
    <div class="kpi-card"><p>Crisis Alerts</p><h3>${kpis.crisisAlerts}</h3></div>
  `;
}

// -----------------------------
// SENTIMENT TREND (Dashboard)
// -----------------------------
function renderSentimentTrend(data) {
  const ctx = document.getElementById("sentimentChart");
  if (!ctx) return;

  new Chart(ctx, {
    type: "line",
    data: {
      labels: data.map(d => d.date),
      datasets: [
        { label: "Positive", data: data.map(d => d.positive), borderColor: "#4CAF50" },
        { label: "Negative", data: data.map(d => d.negative), borderColor: "#F44336" },
        { label: "Neutral", data: data.map(d => d.neutral), borderColor: "#FFC107" }
      ]
    },
    options: { responsive: true }
  });
}

// -----------------------------
// TRENDS
// -----------------------------
function renderTrends(trends) {
  const list1 = document.getElementById("trendsList");
  const list2 = document.getElementById("trendsListPage");

  if (list1) list1.innerHTML = trends.map(t => `<li>${t.keyword} (${t.mentions})</li>`).join("");
  if (list2) list2.innerHTML = trends.map(t => `<li>${t.keyword} (${t.mentions})</li>`).join("");

  const top = document.getElementById("trendingTopic");
  if (top) top.textContent = trends[0]?.keyword || "—";
}

// -----------------------------
// COMPLAINTS
// -----------------------------
function renderComplaints(complaints) {
  const list = document.getElementById("complaintsList");
  const table = document.getElementById("complaintsTableBody");

  if (list)
    list.innerHTML = complaints.map(c => `<li>${c.title} — ${c.channel}</li>`).join("");

  if (table)
    table.innerHTML = complaints
      .map(
        c => `
      <tr>
        <td>${c.id}</td>
        <td>${c.title}</td>
        <td>${c.channel}</td>
        <td>${c.severity}</td>
        <td>${c.status}</td>
      </tr>`
      )
      .join("");
}

// -----------------------------
// INSIGHTS
// -----------------------------
function renderInsights(insights) {
  const list1 = document.getElementById("insightsList");
  const list2 = document.getElementById("insightsListPage");

  if (list1)
    list1.innerHTML = insights.map(i => `<li>${i.text}</li>`).join("");

  if (list2)
    list2.innerHTML = insights.map(i => `<li>${i.category}: ${i.text}</li>`).join("");
}

// -----------------------------
// CRISIS
// -----------------------------
function renderCrisis(crisis) {
  const list = document.getElementById("crisisList");
  if (!list) return;

  list.innerHTML = crisis
    .map(c => `<li><strong>${c.type}</strong> — ${c.description}</li>`)
    .join("");
}

// -----------------------------
// BI PAGE
// -----------------------------
function renderBI(bi) {
  if (!bi) return;

  const scores = document.getElementById("biScores");
  const risks = document.getElementById("biRisks");
  const opp = document.getElementById("biOpportunities");
  const actions = document.getElementById("biActions");

  if (scores)
    scores.innerHTML = `
      <div class="kpi-card"><p>Overall Score</p><h3>${bi.overall}</h3></div>
      <div class="kpi-card"><p>Sentiment Score</p><h3>${bi.sentiment}</h3></div>
      <div class="kpi-card"><p>Market Position</p><h3>${bi.market}</h3></div>
      <div class="kpi-card"><p>Risk Score</p><h3>${bi.risk}</h3></div>
    `;

  if (risks)
    risks.innerHTML = bi.risks.map(r => `<li>${r}</li>`).join("");

  if (opp)
    opp.innerHTML = bi.opportunities.map(o => `<li>${o}</li>`).join("");

  if (actions)
    actions.innerHTML = bi.actions.map(a => `<li>${a}</li>`).join("");
}
