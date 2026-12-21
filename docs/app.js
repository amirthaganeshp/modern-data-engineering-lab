const t = document.getElementById('themeToggle');
if (t) {
  t.addEventListener('click', () => {
    const c = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', c);
    try { localStorage.setItem('theme', c); } catch (e) {}
  });
}

// --- 0A. Data Engineering Lifecycle (5 Stages) & 6 Core Undercurrents ---
document.getElementById('lifeSvg').innerHTML = `
<svg viewBox="0 0 760 154">
  <rect x="14" y="14" width="132" height="58" rx="9" fill="rgba(148,163,184,0.16)" stroke="var(--muted)" stroke-width="1.8"/><text x="80" y="39" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">1. Generation</text><text x="80" y="57" text-anchor="middle" fill="var(--muted)" font-size="9">OLTP · Apps · IoT · APIs</text>
  <line x1="146" y1="43" x2="168" y2="43" stroke="#38bdf8" stroke-width="2.2"/>
  <rect x="168" y="14" width="128" height="58" rx="9" fill="rgba(251,146,60,0.16)" stroke="#fb923c" stroke-width="2"/><text x="232" y="39" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="700">2. Storage</text><text x="232" y="57" text-anchor="middle" fill="var(--muted)" font-size="9">GCS/S3 · Lakehouse · BQ</text>
  <line x1="296" y1="43" x2="318" y2="43" stroke="#38bdf8" stroke-width="2.2"/>
  <rect x="318" y="14" width="128" height="58" rx="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2"/><text x="382" y="39" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">3. Ingestion</text><text x="382" y="57" text-anchor="middle" fill="var(--muted)" font-size="9">Batch · CDC · Streaming</text>
  <line x1="446" y1="43" x2="468" y2="43" stroke="#34d399" stroke-width="2.2"/>
  <rect x="468" y="14" width="136" height="58" rx="9" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="2"/><text x="536" y="39" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">4. Transformation</text><text x="536" y="57" text-anchor="middle" fill="var(--muted)" font-size="9">Bronze→Silver→Gold · Star</text>
  <line x1="604" y1="43" x2="626" y2="43" stroke="#a78bfa" stroke-width="2.2"/>
  <rect x="626" y="14" width="120" height="58" rx="9" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" stroke-width="2"/><text x="686" y="39" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">5. Serving</text><text x="686" y="57" text-anchor="middle" fill="var(--muted)" font-size="9">BI · ML · Reverse ETL</text>
  <rect x="14" y="88" width="732" height="52" rx="9" fill="rgba(56,189,248,0.10)" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="380" y="108" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">6 Core Undercurrents (Cutting Across Every Stage)</text>
  <text x="380" y="128" text-anchor="middle" fill="var(--text)" font-size="10">Security · Data Mgmt &amp; Governance · DataOps · Data Architecture (FinOps) · Orchestration · Software Engineering</text>
</svg>`;

let lifeId = 'under';
const LIFE_ITEMS = [
  { id: 'gen', lbl: '1. Generation', a: '<strong>Source systems</strong> create raw data continuously.', b: 'OLTP databases, mobile apps, IoT sensors, third-party SaaS APIs.', c: 'Always ask: schema? update frequency? CDC vs full snapshot?' },
  { id: 'stor', lbl: '2. Storage', a: 'Persistent home for raw and processed data.', b: 'Object storage (GCS/S3), Data Lakes, Warehouses (BigQuery/Snowflake), Lakehouses.', c: 'Balance cost (Pennies/GB) vs query speed &amp; ACID updates.' },
  { id: 'ing', lbl: '3. Ingestion', a: 'Pipelines reliably move data from sources into storage.', b: '<strong>Batch</strong> (scheduled intervals) or <strong>Streaming</strong> (real-time events / CDC).', c: 'Make ingestion idempotent so retries never create duplicates.' },
  { id: 'trn', lbl: '4. Transformation', a: 'Cleans, validates, joins &amp; models raw data into analytics-ready tables.', b: '<strong>Medallion</strong> (Bronze → Silver → Gold) &amp; <strong>Star Schema</strong> dimensional modeling.', c: 'Add automated dbt/Dataform tests (<code>not_null</code>, <code>unique</code>, relationships).' },
  { id: 'srv', lbl: '5. Serving', a: 'Delivers clean data to downstream consumers.', b: '<strong>BI dashboards</strong>, <strong>ML models / features</strong>, or <strong>Reverse ETL</strong> back into apps.', c: 'Focus on freshness SLAs, fast reads &amp; clear semantic metrics.' },
  { id: 'under', lbl: '6 Undercurrents', a: '<strong>Security &amp; Governance:</strong> IAM, encryption, PII masking, quality, lineage &amp; schema evolution.', b: '<strong>DataOps &amp; Architecture:</strong> Automated tests, CI/CD, observability, FinOps cost control, Batch vs Stream.', c: '<strong>Orchestration &amp; SWE:</strong> Airflow/Dagster/Prefect scheduling + modular, version-controlled, testable code.' },
];
function renderLifecycle() {
  document.getElementById('lifeTabs').innerHTML = LIFE_ITEMS.map((x) => `<button type="button" class="seg-btn ${x.id === lifeId ? 'active' : ''}" data-id="${x.id}">${x.lbl}</button>`).join('');
  document.getElementById('lifeTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { lifeId = b.dataset.id; renderLifecycle(); }));
  const cur = LIFE_ITEMS.find((x) => x.id === lifeId);
  document.getElementById('lifeCards').innerHTML = [
    ['card why-card', 'What It Is', cur.a],
    ['card ok-card', 'Examples &amp; Patterns', cur.b],
    ['card warn-card', 'What To Watch', cur.c],
  ].map(([cls, h, b]) => `<div class="${cls}"><strong>${h}</strong><span>${b}</span></div>`).join('');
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

// --- 1A. Data Warehouse vs Data Lake vs Data Lakehouse ---
let lakeId = 'lakehouse';
const LAKES = {
  warehouse: {
    lbl: 'Data Warehouse',
    what: '<strong>Clean, structured SQL tables</strong> (BigQuery, Snowflake, Redshift) optimized for fast BI reporting.',
    pros: 'ACID transactions, strict schemas, blazing SQL dashboards, easy governance.',
    cons: 'Expensive for huge raw JSON/logs/images; less flexible for unstructured ML data.',
    svg: () => `<svg viewBox="0 0 760 140"><rect x="30" y="24" width="170" height="90" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2"/><text x="115" y="54" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Structured Sources</text><text x="115" y="74" text-anchor="middle" fill="var(--text)" font-size="10">Orders · CRM · ERP</text><text x="115" y="92" text-anchor="middle" fill="var(--muted)" font-size="9">Fixed schema required</text><line x1="200" y1="69" x2="270" y2="69" stroke="#38bdf8" stroke-width="2.5"/><rect x="270" y="18" width="230" height="102" rx="10" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="2.2"/><text x="385" y="48" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Data Warehouse</text><text x="385" y="70" text-anchor="middle" fill="var(--text)" font-size="10">Proprietary columnar tables</text><text x="385" y="90" text-anchor="middle" fill="var(--muted)" font-size="9.5">BigQuery · Snowflake · Redshift</text><line x1="500" y1="69" x2="564" y2="69" stroke="#34d399" stroke-width="2.5"/><rect x="564" y="24" width="166" height="90" rx="10" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" stroke-width="2"/><text x="647" y="58" text-anchor="middle" fill="#a78bfa" font-size="11.5" font-weight="700">BI Dashboards</text><text x="647" y="78" text-anchor="middle" fill="var(--text)" font-size="10">Tableau · Looker · Power BI</text></svg>`,
  },
  lake: {
    lbl: 'Data Lake',
    what: '<strong>Cheap object storage</strong> (GCS / S3) holding raw CSV, JSON, Parquet, logs, images &amp; audio.',
    pros: 'Pennies per GB, schema-on-read (save first, figure out later!), ideal for raw ML &amp; archives.',
    cons: 'Without governance &amp; metadata, turns into a <strong>Data Swamp</strong> (slow, duplicate, hard to update!).',
    svg: () => `<svg viewBox="0 0 760 140"><rect x="30" y="24" width="170" height="90" rx="10" fill="rgba(251,146,60,0.16)" stroke="#fb923c" stroke-width="2"/><text x="115" y="54" text-anchor="middle" fill="#fb923c" font-size="11.5" font-weight="700">Any Raw Data</text><text x="115" y="74" text-anchor="middle" fill="var(--text)" font-size="10">JSON · CSV · Logs · Images</text><text x="115" y="92" text-anchor="middle" fill="var(--muted)" font-size="9">No schema needed upfront</text><line x1="200" y1="69" x2="270" y2="69" stroke="#fb923c" stroke-width="2.5"/><rect x="270" y="18" width="230" height="102" rx="10" fill="rgba(251,146,60,0.14)" stroke="#fb923c" stroke-width="2.2" stroke-dasharray="6,4"/><text x="385" y="48" text-anchor="middle" fill="#fb923c" font-size="12" font-weight="700">Data Lake (GCS / S3)</text><text x="385" y="70" text-anchor="middle" fill="var(--text)" font-size="10">Cheap raw files — NO ACID</text><text x="385" y="90" text-anchor="middle" fill="#f43f5e" font-size="9.5">⚠ Swamp risk without catalog!</text><line x1="500" y1="69" x2="564" y2="69" stroke="#38bdf8" stroke-width="2.5"/><rect x="564" y="24" width="166" height="90" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2"/><text x="647" y="58" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Spark / ML Jobs</text><text x="647" y="78" text-anchor="middle" fill="var(--text)" font-size="10">Batch ETL · Deep Learning</text></svg>`,
  },
  lakehouse: {
    lbl: 'Data Lakehouse ★',
    what: '<strong>Open Parquet files + ACID metadata layer</strong> (Apache Iceberg, Delta Lake, Hudi, BigLake).',
    pros: '<strong>Best of both!</strong> Cheap lake storage + Warehouse SQL speed + ACID updates + <em>Time Travel</em> + zero lock-in!',
    cons: 'Needs periodic small-file compaction &amp; clear catalog governance.',
    svg: () => `<svg viewBox="0 0 760 140"><rect x="24" y="20" width="150" height="96" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2"/><text x="99" y="52" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">All Sources</text><text x="99" y="72" text-anchor="middle" fill="var(--text)" font-size="9.8">DBs · APIs · Streams</text><text x="99" y="90" text-anchor="middle" fill="var(--muted)" font-size="9">Images · Logs · Tables</text><line x1="174" y1="68" x2="220" y2="68" stroke="#34d399" stroke-width="2.5"/><rect x="220" y="14" width="320" height="108" rx="10" fill="rgba(52,211,153,0.14)" stroke="#34d399" stroke-width="2.2"/><text x="380" y="38" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Data Lakehouse (Open Standard)</text><rect x="240" y="48" width="280" height="28" rx="6" fill="rgba(167,139,250,0.22)" stroke="#a78bfa"/><text x="380" y="66" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">Metadata Layer: Iceberg / Delta (ACID · Time Travel)</text><rect x="240" y="84" width="280" height="28" rx="6" fill="rgba(56,189,248,0.2)" stroke="#38bdf8"/><text x="380" y="102" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">Cheap Storage: GCS / S3 + Parquet Files</text><line x1="540" y1="68" x2="584" y2="68" stroke="#a78bfa" stroke-width="2.5"/><rect x="584" y="20" width="152" height="96" rx="10" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" stroke-width="2"/><text x="660" y="52" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">BI + SQL + ML</text><text x="660" y="72" text-anchor="middle" fill="var(--text)" font-size="9.8">BigQuery · Spark · DuckDB</text><text x="660" y="90" text-anchor="middle" fill="var(--muted)" font-size="9">1 copy, many engines!</text></svg>`,
  },
};
function renderLake() {
  document.getElementById('lakeTabs').innerHTML = Object.entries(LAKES).map(([id, o]) => `<button type="button" class="seg-btn ${id === lakeId ? 'active' : ''}" data-id="${id}">${o.lbl}</button>`).join('');
  document.getElementById('lakeTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { lakeId = b.dataset.id; renderLake(); }));
  const c = LAKES[lakeId];
  document.getElementById('lakeSvg').innerHTML = c.svg();
  document.getElementById('lakeCards').innerHTML = [
    ['card why-card', c.lbl, c.what],
    ['card ok-card', 'Strengths', c.pros],
    ['card warn-card', 'Watch Out For', c.cons],
  ].map(([cls, h, b]) => `<div class="${cls}"><strong>${h}</strong><span>${b}</span></div>`).join('');
}

// --- 1B-1. Data Ingestion Tools ---
let ingId = 'batch';
const ING_TOOLS = {
  batch: { lbl: 'Batch / Connectors', analogy: 'Daily delivery truck', tools: 'Fivetran, Airbyte, BigQuery DTS, API/CSV scripts', best: 'SaaS apps (Stripe, Salesforce), nightly/hourly syncs, CSV drops.' },
  cdc: { lbl: 'CDC (DB Logs)', analogy: 'Reading only edited lines in a doc', tools: 'Debezium, GCP Datastream, AWS DMS', best: 'Live Postgres/MySQL replicas without hammering prod with SELECT *.' },
  stream: { lbl: 'Event Streaming', analogy: '24/7 moving conveyor belt', tools: 'Apache Kafka, Google Pub/Sub, AWS Kinesis', best: 'Clickstreams, IoT sensors, instant fraud &amp; delivery tracking.' },
};
function renderIngest() {
  document.getElementById('ingTabs').innerHTML = Object.entries(ING_TOOLS).map(([id, o]) => `<button type="button" class="seg-btn ${id === ingId ? 'active' : ''}" data-id="${id}">${o.lbl}</button>`).join('');
  document.getElementById('ingTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { ingId = b.dataset.id; renderIngest(); }));
  const c = ING_TOOLS[ingId];
  document.getElementById('ingCards').innerHTML = [
    ['card why-card', 'Everyday Analogy', c.analogy],
    ['card ok-card', 'Popular Tools', c.tools],
    ['card', 'Best Used For', c.best],
  ].map(([cls, h, b]) => `<div class="${cls}"><strong>${h}</strong><span>${b}</span></div>`).join('');
}

// --- 1B-2. Data Processing: Batch vs Micro-Batch vs Streaming ---
let procId = 'stream';
const PROCS = {
  batch: { lbl: 'Batch', lat: 'Minutes – Hours', tools: 'BigQuery, dbt, PySpark, Polars', note: 'Collects a full day/hour of data, then processes it in 1 big efficient wave.' },
  micro: { lbl: 'Micro-Batch', lat: '1 – 30 Seconds', tools: 'Spark Structured Streaming', note: 'Chops live events into tiny 5-second mini-batches for near-real-time dashboards.' },
  stream: { lbl: 'True Streaming', lat: 'Milliseconds', tools: 'Apache Beam / Dataflow, Apache Flink', note: 'Processes every single event instantly as it arrives (with Windowing &amp; Watermarks).' },
};
function renderProc() {
  document.getElementById('procTabs').innerHTML = Object.entries(PROCS).map(([id, o]) => `<button type="button" class="seg-btn ${id === procId ? 'active' : ''}" data-id="${id}">${o.lbl}</button>`).join('');
  document.getElementById('procTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { procId = b.dataset.id; renderProc(); }));
  const p = PROCS[procId];
  const visual = procId === 'batch'
    ? '<rect x="36" y="28" width="110" height="36" rx="6" fill="rgba(56,189,248,0.28)" stroke="#38bdf8"/><text x="91" y="50" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">12:00 AM Chunk</text><rect x="210" y="28" width="110" height="36" rx="6" fill="rgba(56,189,248,0.28)" stroke="#38bdf8"/><text x="265" y="50" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">Next Day Chunk</text>'
    : procId === 'micro'
      ? [0, 1, 2, 3, 4].map((i) => `<rect x="${22 + i * 74}" y="30" width="58" height="32" rx="5" fill="rgba(167,139,250,0.28)" stroke="#a78bfa"/><text x="${51 + i * 74}" y="50" text-anchor="middle" fill="var(--text)" font-size="9">5s #${i + 1}</text>`).join('')
      : [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${34 + i * 48}" cy="46" r="11" fill="rgba(52,211,153,0.35)" stroke="#34d399"/><text x="${34 + i * 48}" y="50" text-anchor="middle" fill="var(--text)" font-size="8.5" font-weight="700">e${i + 1}</text>`).join('');
  document.getElementById('procSvg').innerHTML = `<svg viewBox="0 0 400 84">${visual}<line x1="16" y1="70" x2="384" y2="70" stroke="var(--border)"/><text x="200" y="81" text-anchor="middle" fill="var(--muted)" font-size="9">Time → · Latency: ${p.lat}</text></svg>`;
  document.getElementById('procMeta').innerHTML = `<strong>${p.lbl} (${p.lat}):</strong> ${p.note} <em>Tools: ${p.tools}.</em>`;
}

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

// --- 3B. Airflow Orchestrator Deep Dive Concepts ---
let afId = 'dag';
const AF_CONCEPTS = {
  dag: { lbl: 'DAG & Schedule', body: '<strong>DAG (Directed Acyclic Graph):</strong> A Python blueprint listing tasks, arrows (<code>extract &gt;&gt; transform</code>), and a cron schedule (<code>@daily</code>). <em>Acyclic</em> means no infinite loops!' },
  ops: { lbl: 'Operators', body: '<strong>Operators = Task Templates:</strong> <code>BashOperator</code> (shell), <code>PythonOperator</code> (glue code), <code>BigQueryInsertJobOperator</code> (SQL), <code>DataprocCreateBatchOperator</code> (PySpark). One operator = 1 task.' },
  sensors: { lbl: 'Sensors', body: '<strong>Sensors wait for conditions</strong> (like a CSV landing in GCS). Always set <code>mode="reschedule"</code> in production so waiting tasks release their worker slot!' },
  xcom: { lbl: 'XComs', body: '<strong>XCom = Tiny Mailbox</strong> for passing small metadata (e.g., row count or file path) between tasks. <em>Never pass big DataFrames through XCom</em> — write files to GCS instead!' },
  retry: { lbl: 'Retries & Backfills', body: 'Set <code>retries=2</code> + alerts on failure. Always use <code>{{ ds }}</code> (logical date) instead of <code>datetime.now()</code> so historical <strong>backfills</strong> are 100% reproducible.' },
  pools: { lbl: 'Pools & Idempotency', body: '<strong>Pools</strong> cap concurrent tasks so you don’t crash source DBs. <strong>Idempotency</strong> (date-partitioned <code>MERGE</code> / <code>DELETE+INSERT</code>) guarantees re-runs never duplicate rows.' },
  thin: { lbl: 'Thin Orchestrator', body: '<strong>Golden Rule:</strong> Airflow is the <em>conductor</em>, not the musician! Keep Airflow lightweight — delegate heavy crunching to <strong>BigQuery, dbt, Spark, or Dataflow</strong>.' },
};
function renderAf() {
  document.getElementById('afTabs').innerHTML = Object.entries(AF_CONCEPTS).map(([id, o]) => `<button type="button" class="seg-btn ${id === afId ? 'active' : ''}" data-id="${id}">${o.lbl}</button>`).join('');
  document.getElementById('afTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { afId = b.dataset.id; renderAf(); }));
  document.getElementById('afCard').innerHTML = AF_CONCEPTS[afId].body;
}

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

renderLifecycle();
renderGlossary();
renderLake();
renderIngest();
renderProc();
renderDbt();
renderDag();
renderAf();
renderSpark();
renderStorage();
