const t = document.getElementById('themeToggle');
if (t) {
  t.addEventListener('click', () => {
    const c = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', c);
    try { localStorage.setItem('theme', c); } catch (e) {}
  });
}

// --- 0. Plain-English Glossary ---
let glossCat = 'All';
const GLOSSARY = [
  { cat: 'Core Pipeline', term: 'ETL vs ELT', what: 'ETL transforms before loading. ELT loads raw data first, then transforms inside BigQuery/Snowflake.', ex: 'Chop veggies before storing (ETL) vs store whole & chop when cooking (ELT).' },
  { cat: 'Core Pipeline', term: 'Batch vs Streaming', what: 'Batch runs in big scheduled chunks. Streaming handles events live one-by-one in seconds.', ex: 'Nightly bank statement (batch) vs instant fraud alert (streaming).' },
  { cat: 'Core Pipeline', term: 'Medallion (Bronze/Silver/Gold)', what: '3 layers: Bronze (raw), Silver (cleaned/joined), Gold (business KPI marts).', ex: 'Crude oil → refined fuel → car gas tank.' },
  { cat: 'Core Pipeline', term: 'CDC (Change Data Capture)', what: 'Streams only changed/new/deleted rows instead of copying whole tables nightly.', ex: 'Syncing only edited lines in a doc instead of re-sending the book.' },
  { cat: 'dbt / Dataform', term: 'dbt / Dataform (SQLX)', what: 'Software engineering for SQL: version control, ref() lineage, automated tests & docs.', ex: 'Replaces 50 messy loose SQL scripts with a tested graph.' },
  { cat: 'dbt / Dataform', term: 'Materialization', what: 'How a model is saved: View (query), Table (copy), Incremental (new rows only), Ephemeral (CTE).', ex: 'Recipe card (View) vs cooked meal (Table).' },
  { cat: 'dbt / Dataform', term: 'Data Lineage', what: 'Family tree showing where each table came from and what breaks if you edit a column.', ex: 'Click a column and see all downstream dashboards.' },
  { cat: 'Airflow', term: 'DAG (Directed Acyclic Graph)', what: 'A flowchart of tasks with arrows showing order and NO infinite loops.', ex: 'mix → pour → bake → frost (never frost before baking!).' },
  { cat: 'Airflow', term: 'Idempotency', what: 'Running the same job twice gives the exact same result with zero duplicates.', ex: 'Pressing an elevator button 5 times still calls 1 elevator.' },
  { cat: 'Airflow', term: 'Backfill & Sensor', what: 'Backfill reruns past dates cleanly. Sensor waits politely until an input file arrives.', ex: 'Re-generating last month’s invoices after fixing a tax rule.' },
  { cat: 'PySpark & Beam', term: 'Partition & Shuffle', what: 'Partition = slice of data on 1 worker. Shuffle = expensive copying across the network.', ex: 'Sorting playing cards across 4 desks — tossing hearts to Desk 2 is a shuffle!' },
  { cat: 'PySpark & Beam', term: 'Apache Beam / Dataflow', what: 'Unified Python/Java pipeline that runs identically on batch files AND live streams.', ex: 'Write once, run on Pub/Sub streams or GCS batch files.' },
];
const GLOSS_CATS = ['All', 'Core Pipeline', 'dbt / Dataform', 'Airflow', 'PySpark & Beam'];
function renderGlossary() {
  const q = (document.getElementById('glossSearch').value || '').trim().toLowerCase();
  document.getElementById('glossTabs').innerHTML = GLOSS_CATS.map((c) => `<button type="button" class="seg-btn ${c === glossCat ? 'active' : ''}" data-c="${c}">${c}</button>`).join('');
  document.getElementById('glossTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { glossCat = b.dataset.c; renderGlossary(); }));
  const items = GLOSSARY.filter((g) => (glossCat === 'All' || g.cat === glossCat) && (!q || g.term.toLowerCase().includes(q) || g.what.toLowerCase().includes(q) || g.ex.toLowerCase().includes(q)));
  document.getElementById('glossGrid').innerHTML = items.length
    ? items.map((g) => `<div class="card why-card"><strong>${g.term}</strong><div>${g.what}</div><div style="margin-top:4px;color:var(--muted);font-size:11.8px;"><em>Example:</em> ${g.ex}</div></div>`).join('')
    : '<div class="card">No matching terms — try clearing search!</div>';
}
document.getElementById('glossSearch').addEventListener('input', renderGlossary);

// --- 1. End-to-End Medallion Pipeline SVG ---
document.getElementById('pipeSvg').innerHTML = `
<svg viewBox="0 0 760 140">
  <rect x="12" y="24" width="128" height="72" rx="9" fill="rgba(148,163,184,0.14)" stroke="var(--muted)" stroke-width="1.8"/><text x="76" y="50" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Sources</text><text x="76" y="68" text-anchor="middle" fill="var(--muted)" font-size="9.5">APIs · DBs · Pub/Sub</text><text x="76" y="84" text-anchor="middle" fill="#38bdf8" font-size="8.8">01_ingestion / 07_cdc</text>
  <line x1="140" y1="60" x2="176" y2="60" stroke="#38bdf8" stroke-width="2.5"/>
  <rect x="176" y="24" width="132" height="72" rx="9" fill="rgba(251,146,60,0.16)" stroke="#fb923c" stroke-width="2"/><text x="242" y="50" text-anchor="middle" fill="#fb923c" font-size="11.5" font-weight="700">Bronze (Raw)</text><text x="242" y="68" text-anchor="middle" fill="var(--text)" font-size="9.5">GCS / Parquet / Iceberg</text><text x="242" y="84" text-anchor="middle" fill="var(--muted)" font-size="8.8">06_storage_decisions</text>
  <line x1="308" y1="60" x2="344" y2="60" stroke="#38bdf8" stroke-width="2.5"/>
  <rect x="344" y="24" width="138" height="72" rx="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2"/><text x="413" y="50" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Silver (Cleaned)</text><text x="413" y="68" text-anchor="middle" fill="var(--text)" font-size="9.5">dbt / Dataform / Spark</text><text x="413" y="84" text-anchor="middle" fill="var(--muted)" font-size="8.8">02_beam / 04_spark</text>
  <line x1="482" y1="60" x2="518" y2="60" stroke="#34d399" stroke-width="2.5"/>
  <rect x="518" y="24" width="124" height="72" rx="9" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="2"/><text x="580" y="50" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Gold (Marts)</text><text x="580" y="68" text-anchor="middle" fill="var(--text)" font-size="9.5">BigQuery KPI Tables</text><text x="580" y="84" text-anchor="middle" fill="var(--muted)" font-size="8.8">03_bigquery</text>
  <line x1="642" y1="60" x2="668" y2="60" stroke="#a78bfa" stroke-width="2.5"/>
  <rect x="668" y="24" width="80" height="72" rx="9" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" stroke-width="2"/><text x="708" y="54" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">BI &amp; ML</text><text x="708" y="72" text-anchor="middle" fill="var(--muted)" font-size="9">08 / 09</text>
  <rect x="176" y="108" width="466" height="22" rx="6" fill="rgba(56,189,248,0.12)" stroke="var(--border)"/><text x="409" y="123" text-anchor="middle" fill="var(--accent)" font-size="9.8" font-weight="700">Orchestrated by Airflow / Cloud Composer (05_orchestration) · Governed by IAM &amp; Lineage (10_governance)</text>
</svg>`;

// --- 2. dbt & Dataform Materializations + Lineage ---
let dbtId = 'incremental';
const DBTS = {
  view: { lbl: 'View', how: 'Saves only the SQL query — zero storage copy, runs fresh every time someone reads it.', use: 'Lightweight staging models (<code>stg_orders</code>) that just rename columns &amp; cast types.', cost: 'Low storage · Higher query cost if scanned repeatedly.' },
  table: { lbl: 'Table', how: 'Drops and rebuilds the entire physical table on every dbt/Dataform run.', use: 'Small–medium final marts queried heavily by BI dashboards.', cost: 'Fast dashboard reads · Rebuild cost grows with table size.' },
  incremental: { lbl: 'Incremental', how: 'Processes &amp; merges <strong>only new/changed rows</strong> since the last run.', use: 'Huge event, clickstream &amp; transaction tables (millions–billions of rows).', cost: '<strong>Saves up to 90%</strong> compute cost on daily runs!' },
  ephemeral: { lbl: 'Ephemeral', how: 'Compiles inline as a CTE (<code>WITH ...</code>) inside downstream models — never saved.', use: 'Tiny reusable helper SQL snippets used by 1–2 downstream models.', cost: 'Zero storage · Harder to query directly when debugging.' },
};
function renderDbt() {
  document.getElementById('dbtTabs').innerHTML = Object.entries(DBTS).map(([id, o]) => `<button type="button" class="seg-btn ${id === dbtId ? 'active' : ''}" data-id="${id}">${o.lbl}</button>`).join('');
  document.getElementById('dbtTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { dbtId = b.dataset.id; renderDbt(); }));
  const cur = DBTS[dbtId];
  document.getElementById('dbtSvg').innerHTML = `
  <svg viewBox="0 0 760 110">
    <rect x="24" y="28" width="144" height="52" rx="8" fill="rgba(251,146,60,0.16)" stroke="#fb923c" stroke-width="1.8"/><text x="96" y="51" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="700">raw_orders</text><text x="96" y="68" text-anchor="middle" fill="var(--muted)" font-size="9">source()</text>
    <line x1="168" y1="54" x2="218" y2="54" stroke="#38bdf8" stroke-width="2.5"/>
    <rect x="218" y="28" width="144" height="52" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.8"/><text x="290" y="51" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">stg_orders</text><text x="290" y="68" text-anchor="middle" fill="var(--muted)" font-size="9">ref('raw_orders') · View</text>
    <line x1="362" y1="54" x2="412" y2="54" stroke="#38bdf8" stroke-width="2.5"/>
    <rect x="412" y="28" width="150" height="52" rx="8" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" stroke-width="1.8"/><text x="487" y="51" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">int_order_items</text><text x="487" y="68" text-anchor="middle" fill="var(--muted)" font-size="9">Tests: not_null, unique</text>
    <line x1="562" y1="54" x2="606" y2="54" stroke="#34d399" stroke-width="2.5"/>
    <rect x="606" y="28" width="136" height="52" rx="8" fill="rgba(52,211,153,0.2)" stroke="#34d399" stroke-width="2.2"/><text x="674" y="51" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">mart_revenue</text><text x="674" y="68" text-anchor="middle" fill="var(--text)" font-size="9">${cur.lbl}</text>
  </svg>`;
  document.getElementById('dbtCards').innerHTML = [
    ['card why-card', `How ${cur.lbl} Works`, cur.how],
    ['card ok-card', 'When to Use It', cur.use],
    ['card warn-card', 'Cost & Speed Tradeoff', cur.cost],
  ].map(([cls, h, b]) => `<div class="${cls}"><strong>${h}</strong><span>${b}</span></div>`).join('');
}

// --- 3. Airflow DAG Execution Simulator ---
let dagMode = 'ok';
function renderDag() {
  const tasks = [
    { id: 'extract', lbl: 'extract', x: 16, st: 'SUCCESS' },
    { id: 'validate', lbl: 'validate', x: 112, st: 'SUCCESS' },
    { id: 'transform', lbl: 'transform', x: 208, st: dagMode === 'fail' ? 'FAILED' : 'SUCCESS' },
    { id: 'publish', lbl: 'publish', x: 308, st: dagMode === 'fail' ? 'UPSTREAM_FAILED' : 'SUCCESS' },
  ];
  const col = (s) => (s === 'SUCCESS' ? '#34d399' : s === 'FAILED' ? '#f43f5e' : '#fb923c');
  const nodes = tasks.map((tk, i) => `
    ${i < 3 ? `<line x1="${tk.x + 76}" y1="54" x2="${tasks[i + 1].x}" y2="54" stroke="var(--muted)" stroke-width="2.2"/>` : ''}
    <rect x="${tk.x}" y="30" width="76" height="48" rx="8" fill="rgba(15,23,42,0.45)" stroke="${col(tk.st)}" stroke-width="2.2"/>
    <text x="${tk.x + 38}" y="51" text-anchor="middle" fill="var(--text)" font-size="10.2" font-weight="700">${tk.lbl}</text>
    <text x="${tk.x + 38}" y="68" text-anchor="middle" fill="${col(tk.st)}" font-size="7.5" font-weight="700">${tk.st}</text>`).join('');
  document.getElementById('dagSvg').innerHTML = `<svg viewBox="0 0 404 106">${nodes}<text x="202" y="96" text-anchor="middle" fill="var(--muted)" font-size="9.5">Tasks run strictly left → right (no cycles allowed in a DAG)</text></svg>`;
  document.getElementById('dagMeta').innerHTML = dagMode === 'fail'
    ? '<strong style="color:var(--danger)">transform FAILED!</strong> Airflow automatically blocked <code>publish</code> as <strong>UPSTREAM_FAILED</strong> so bad data never reaches dashboards.'
    : '<strong style="color:var(--accent-2)">All 4 tasks SUCCESS!</strong> Safe to retry anytime because each task is idempotent (no duplicate rows).';
}
document.getElementById('dagOkBtn').addEventListener('click', () => { dagMode = 'ok'; renderDag(); });
document.getElementById('dagFailBtn').addEventListener('click', () => { dagMode = 'fail'; renderDag(); });
document.getElementById('dagRetryBtn').addEventListener('click', () => { dagMode = 'ok'; renderDag(); });

// --- 4. PySpark Narrow vs Wide Shuffles ---
let sparkType = 'wide';
function renderSpark() {
  const parts = Number(document.getElementById('spPart').value);
  const bcast = document.getElementById('spBcast').checked;
  document.getElementById('spPartVal').textContent = String(parts);
  document.getElementById('sparkTabs').innerHTML = [['narrow', 'Narrow (filter/map)'], ['wide', 'Wide (groupBy/join)']].map(([id, l]) => `<button type="button" class="seg-btn ${id === sparkType ? 'active' : ''}" data-id="${id}">${l}</button>`).join('');
  document.getElementById('sparkTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { sparkType = b.dataset.id; renderSpark(); }));
  const total = 1000;
  const shuffled = sparkType === 'narrow' || bcast ? 0 : Math.floor((total * (parts - 1)) / parts);
  let lanes = '';
  for (let i = 0; i < parts; i++) {
    const x = 22 + i * (360 / parts);
    const w = (360 / parts) - 10;
    lanes += `<rect x="${x.toFixed(1)}" y="24" width="${w.toFixed(1)}" height="28" rx="5" fill="rgba(56,189,248,0.2)" stroke="#38bdf8"/><text x="${(x + w / 2).toFixed(1)}" y="42" text-anchor="middle" fill="var(--text)" font-size="9">P${i + 1}</text>`;
    lanes += `<rect x="${x.toFixed(1)}" y="78" width="${w.toFixed(1)}" height="28" rx="5" fill="rgba(52,211,153,0.2)" stroke="#34d399"/><text x="${(x + w / 2).toFixed(1)}" y="96" text-anchor="middle" fill="var(--text)" font-size="9">W${i + 1}</text>`;
    if (sparkType === 'narrow' || bcast) {
      lanes += `<line x1="${(x + w / 2).toFixed(1)}" y1="52" x2="${(x + w / 2).toFixed(1)}" y2="78" stroke="#34d399" stroke-width="2"/>`;
    } else {
      for (let j = 0; j < parts; j++) {
        const tx = 22 + j * (360 / parts) + w / 2;
        lanes += `<line x1="${(x + w / 2).toFixed(1)}" y1="52" x2="${tx.toFixed(1)}" y2="78" stroke="#fb923c" stroke-width="1.2" opacity="0.6"/>`;
      }
    }
  }
  document.getElementById('sparkSvg').innerHTML = `<svg viewBox="0 0 404 126">${lanes}<text x="202" y="120" text-anchor="middle" fill="${shuffled > 0 ? '#fb923c' : '#34d399'}" font-size="9.5" font-weight="700">${shuffled > 0 ? `Wide Shuffle: ~${shuffled} / ${total} rows cross the network!` : 'Zero Network Shuffle (Fast parallel processing!)'}</text></svg>`;
  document.getElementById('sparkMeta').innerHTML = shuffled > 0
    ? '<strong>Expensive!</strong> Orange cross-lines show data moving between workers. Check <em>Broadcast Small Table</em> to skip the shuffle for lookup joins!'
    : bcast && sparkType === 'wide'
      ? '<strong style="color:var(--accent-2)">Broadcast join eliminated the shuffle!</strong> Copies the tiny lookup table once to each worker.'
      : '<strong style="color:var(--accent-2)">Narrow transform:</strong> Every partition finishes independently in RAM.';
}
document.getElementById('spPart').addEventListener('input', renderSpark);
document.getElementById('spBcast').addEventListener('change', renderSpark);

// --- 5. Storage & Processing Picker ---
let storId = 'bq';
const STORAGES = {
  bq: { lbl: 'BigQuery', what: 'Serverless columnar SQL warehouse separating storage &amp; auto-scaling compute.', best: 'Analytics, BI dashboards, dbt/Dataform ELT, huge aggregations.', tip: 'Partition by date &amp; cluster by filter keys to slash scan cost!' },
  lake: { lbl: 'GCS + Parquet / Iceberg', what: 'Cheap cloud object storage with columnar compressed Parquet &amp; open Iceberg tables.', best: 'Bronze raw landing zone, ML datasets, multi-engine lakehouse.', tip: 'Avoid tiny files (&lt; 10 MB) — compact them for fast Spark/BQ reads.' },
  stream: { lbl: 'Pub/Sub + Dataflow', what: 'Event bus + unified Apache Beam engine processing live streams &amp; batch.', best: 'Real-time fraud alerts, IoT telemetry, live clickstreams.', tip: 'Use event-time windowing &amp; watermarks to handle late data.' },
  oltp: { lbl: 'Cloud SQL / Spanner', what: 'Transactional relational databases for live apps (OLTP).', best: 'Orders, user logins, inventory updates needing ACID guarantees.', tip: 'Never run heavy analytics directly here — sync via CDC to BigQuery!' },
};
function renderStorage() {
  document.getElementById('storTabs').innerHTML = Object.entries(STORAGES).map(([id, o]) => `<button type="button" class="seg-btn ${id === storId ? 'active' : ''}" data-id="${id}">${o.lbl}</button>`).join('');
  document.getElementById('storTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { storId = b.dataset.id; renderStorage(); }));
  const c = STORAGES[storId];
  document.getElementById('storCards').innerHTML = [
    ['card why-card', c.lbl, c.what],
    ['card ok-card', 'Best Used For', c.best],
    ['card warn-card', 'Pro Cost / Design Tip', c.tip],
  ].map(([cls, h, b]) => `<div class="${cls}"><strong>${h}</strong><span>${b}</span></div>`).join('');
}

// --- 6. Guides & gcp-pde-hands-on Bridge ---
const BASE = 'https://github.com/amirthaganeshp/modern-data-engineering-lab/tree/main';
const PDE = 'https://github.com/amirthaganeshp/gcp-pde-hands-on/tree/main';
document.getElementById('modGrid').innerHTML = [
  ['00_start_here_plain_english_glossary ↗', 'Zero-jargon glossary with everyday analogies', `${BASE}/00_start_here_plain_english_glossary`],
  ['01_ingestion_and_storage ↗', 'Medallion, Parquet/Iceberg, BigQuery, CDC', `${BASE}/01_ingestion_and_storage`],
  ['02_transformations_dbt_and_dataform ↗', 'dbt refs/tests, Dataform SQLX & materializations', `${BASE}/02_transformations_dbt_and_dataform`],
  ['03_orchestration_airflow_and_composer ↗', 'DAGs, Operators, Sensors, retries & idempotency', `${BASE}/03_orchestration_airflow_and_composer`],
  ['04_distributed_compute_pyspark_and_beam ↗', 'Driver/Executors, shuffles, Beam windowing', `${BASE}/04_distributed_compute_pyspark_and_beam`],
  ['05_governance_cost_and_pde_bridge ↗', 'IAM, PII masking, cost control & PDE mapping', `${BASE}/05_governance_cost_and_pde_bridge`],
  ['gcp-pde-hands-on / 04_managed_spark ↗', 'Runnable Dataproc Serverless PySpark labs', `${PDE}/04_managed_spark`],
  ['gcp-pde-hands-on / 05_orchestration ↗', 'Runnable Airflow / Cloud Composer DAG labs', `${PDE}/05_orchestration`],
].map(([n, d, url]) => `<a class="card" href="${url}" target="_blank" rel="noopener"><strong>${n}</strong><span>${d}</span></a>`).join('');

renderGlossary();
renderDbt();
renderDag();
renderSpark();
renderStorage();
