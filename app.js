const steps = [
  { title: "IQVIA CLM process flow", view: "processFlow", nav: "story" },
  { title: "Portfolio visibility", view: "talkTrack", nav: "story", talk: "portfolio" },
  { title: "Contract command center", view: "dashboard", nav: "home" },
  { title: "Focus on the right contract", view: "talkTrack", nav: "story", talk: "attention" },
  { title: "Contracts needing attention", view: "dashboardFocus", nav: "home" },
  { title: "Open the contract workspace", view: "talkTrack", nav: "story", talk: "workspace" },
  { title: "Open provider agreement", view: "recordRelated", nav: "contract", status: "Draft", path: 2 },
  { title: "Review governed contract data", view: "talkTrack", nav: "story", talk: "details" },
  { title: "Review contract details", view: "recordDetails", nav: "contract", status: "Draft", path: 2 },
  { title: "Move into document authoring", view: "talkTrack", nav: "story", talk: "documents" },
  { title: "Author contract document", view: "recordDocument", nav: "contract", status: "Draft", path: 2 },
  { title: "Create an editable document version", view: "talkTrack", nav: "story", talk: "checkout" },
  { title: "Check out next version", view: "recordDocument", nav: "contract", status: "Draft", path: 2, modal: "checkout" },
  { title: "Launch Word authoring", view: "talkTrack", nav: "story", talk: "openWord" },
  { title: "Open Word for web", view: "recordDocument", nav: "contract", status: "Draft", path: 2, modal: "openingWord" },
  { title: "Author in Word with Salesforce context", view: "talkTrack", nav: "story", talk: "word" },
  { title: "Edit in Word for web", view: "word", nav: "word" },
  { title: "Insert approved clause language", view: "talkTrack", nav: "story", talk: "clauseLibrary" },
  { title: "Insert approved clause", view: "word", nav: "word", modal: "clauseLibrary" },
  { title: "Capture reusable language", view: "talkTrack", nav: "story", talk: "markClause" },
  { title: "Mark selected language", view: "word", nav: "word", modal: "markClause" },
  { title: "Sync the authored version", view: "talkTrack", nav: "story", talk: "checkin" },
  { title: "Sync authored contract", view: "word", nav: "word", modal: "checkinWord" },
  { title: "Generate and track obligations", view: "talkTrack", nav: "story", talk: "obligations" },
  { title: "Generated obligations", view: "recordObligations", nav: "contract", status: "Draft", path: 2 },
  { title: "Route for approval", view: "talkTrack", nav: "story", talk: "submitApproval" },
  { title: "Submit for approval", view: "recordDocument", nav: "contract", status: "In Approval Process", path: 3, toast: "Submit for Approval executed successfully" },
  { title: "Capture approval evidence", view: "talkTrack", nav: "story", talk: "approval" },
  { title: "Approval work item", view: "approval", nav: "approval", status: "Approved", path: 3 },
  { title: "Prepare signature package", view: "talkTrack", nav: "story", talk: "esign" },
  { title: "Prepare signature package", view: "esignSetup", nav: "esign", status: "Awaiting Signature", path: 5 },
  { title: "Signer receives email", view: "talkTrack", nav: "story", talk: "email" },
  { title: "Recipient email", view: "outlook", nav: "external" },
  { title: "Signer completes DocuSign", view: "talkTrack", nav: "story", talk: "signing" },
  { title: "Adopt signature", view: "docusign", nav: "external", modal: "adoptSignature" },
  { title: "Activate the agreement", view: "talkTrack", nav: "story", talk: "activation" },
  { title: "Contract activated", view: "recordDocument", nav: "contract", status: "Activated", path: 7, toast: "Contract activated and obligations are tracking" },
  { title: "Close the loop with analytics", view: "talkTrack", nav: "story", talk: "analytics" },
  { title: "Portfolio analytics", view: "analytics", nav: "home" },
];

const state = {
  index: Math.max(0, Math.min(Number(new URLSearchParams(window.location.search).get("step") || 1) - 1, steps.length - 1)),
};

const data = {
  contractNo: "00000102",
  account: "Auckland Orthopaedic Specialists Ltd",
  contractName: "IQVIA Clinical Trial Site Agreement FY2025-26",
  owner: "Aroha Tuhoe",
  approver: "Maya Patel",
  signer: "Dr. Jake Signer",
  start: "01/07/2025",
  end: "30/06/2026",
  term: "12",
};

const talkTracks = {
  portfolio: {
    eyebrow: "Portfolio command center",
    title: "Begin with the full contract portfolio, not a single record",
    narrative: "The journey starts with leadership visibility: cycle time, value exposure, contract risk, and the exact agreements that need action today.",
    action: "The contract manager reviews the dashboard and chooses the provider agreement with the highest operational priority.",
    features: ["CRM Analytics-style portfolio KPIs", "Contracts needing attention", "Cycle-time and renewal-risk indicators", "One-click drill into the contract workspace"],
  },
  attention: {
    eyebrow: "Prioritization",
    title: "Turn dashboard insight into the next best action",
    narrative: "The selected provider agreement is flagged because it is above target cycle time and requires governed payment language before approval.",
    action: "The user opens the highlighted contract directly from the attention panel.",
    features: ["Risk-based prioritization", "Embedded assistant guidance", "Revenue and renewal context", "Seamless drill-through to Salesforce records"],
  },
  workspace: {
    eyebrow: "Contract workspace",
    title: "Open a single source of truth for the agreement",
    narrative: "The contract workspace brings together the commercial record, lifecycle status, document summary, history, activity, and collaboration tasks.",
    action: "The user reviews the current contract state before moving into detailed fields and document authoring.",
    features: ["Lifecycle path", "Related history", "Document summary", "Real Salesforce activity timeline"],
  },
  details: {
    eyebrow: "Structured contract data",
    title: "Confirm the governed contract fields before authoring",
    narrative: "Key dates, owner, account, term, special terms, and signature fields are visible in the same record used by the downstream process.",
    action: "The user validates the contract data that will drive document generation, approval routing, obligations, and signature tracking.",
    features: ["Controlled field model", "Audit-ready metadata", "Signature readiness fields", "Consistent record governance"],
  },
  documents: {
    eyebrow: "Document workspace",
    title: "Move from contract data into the governed document",
    narrative: "The document tab shows version details, attachments, associated clauses, and a scrollable contract preview with signature placeholders.",
    action: "The user opens the agreement document to prepare it for controlled authoring.",
    features: ["Document versioning", "Contract preview", "Associated clause access", "Attachment management"],
  },
  checkout: {
    eyebrow: "Version governance",
    title: "Create a controlled editable version before changes begin",
    narrative: "Checking out the contract creates a new version while preserving the prior version, so edits are traceable and controlled.",
    action: "The user creates version 2 for Microsoft 365 authoring.",
    features: ["Version lineage", "Controlled checkout", "Draft isolation", "Traceable authoring process"],
  },
  openWord: {
    eyebrow: "Authoring transition",
    title: "Launch Word without losing Salesforce context",
    narrative: "The document opens in Word for web with the Salesforce Contracts Connector available on the right side.",
    action: "The user moves from Salesforce into Word while keeping contract metadata and clause actions connected.",
    features: ["Microsoft 365 authoring", "Connected contract metadata", "Connector-based actions", "Reduced swivel-chair work"],
  },
  word: {
    eyebrow: "Word authoring",
    title: "Edit the contract where legal teams already work",
    narrative: "Word remains the familiar authoring surface, while Salesforce CLM controls approved clauses, version status, and synchronization back to the record.",
    action: "The user edits payment terms and prepares language for governance.",
    features: ["Word for web experience", "Salesforce Contracts Connector", "Controlled clause actions", "Authoring with auditability"],
  },
  clauseLibrary: {
    eyebrow: "Clause governance",
    title: "Insert approved language instead of rewriting terms",
    narrative: "The clause library lets the contract team search, preview, and insert approved payment language directly into the agreement.",
    action: "The user inserts the approved Net 45 payment clause.",
    features: ["Approved clause repository", "Search and preview", "Versioned clause content", "Consistent legal language"],
  },
  markClause: {
    eyebrow: "Reusable language",
    title: "Capture useful contract language for future agreements",
    narrative: "When the team identifies language that should be reused, it can be marked as clause content for future governance.",
    action: "The selected payment language is named and marked for reuse.",
    features: ["Reusable clause creation", "Clause naming", "Future authoring acceleration", "Knowledge capture"],
  },
  checkin: {
    eyebrow: "Document sync",
    title: "Bring the authored version back into IQVIA CLM",
    narrative: "Check-in synchronizes the Word-authored version back to Salesforce so the record, document, clauses, and obligations stay aligned.",
    action: "The user checks in version 2 after finalizing authoring changes.",
    features: ["Version check-in", "Document-record synchronization", "Authoring audit trail", "Clean handoff to operations"],
  },
  obligations: {
    eyebrow: "Obligation management",
    title: "Convert contract commitments into trackable work",
    narrative: "Obligations turn contract language into accountable items with owners, statuses, due dates, and risk indicators.",
    action: "The user reviews the obligations generated from the authored contract.",
    features: ["Obligation extraction", "Compliance status", "At-risk tracking", "Owner accountability"],
  },
  submitApproval: {
    eyebrow: "Approval routing",
    title: "Route the agreement with document and obligation context",
    narrative: "The approval step moves the contract forward only after document content and obligations are ready for review.",
    action: "The user submits the agreement for approval from the contract record.",
    features: ["Configurable approval process", "Status path progression", "Approval readiness", "Visible submission outcome"],
  },
  approval: {
    eyebrow: "Approval evidence",
    title: "Capture reviewer decision, comments, and audit trail",
    narrative: "The approval work item records who reviewed the agreement, when it was reviewed, the result, and the approval comments.",
    action: "The approver records approval and leaves comments for the contract history.",
    features: ["Assigned approver", "Reviewer comments", "Reviewed date", "Auditable approval record"],
  },
  esign: {
    eyebrow: "Signature preparation",
    title: "Prepare the signature package from the approved agreement",
    narrative: "The contract moves into signature preparation with the approved document attached and signer details ready.",
    action: "The user prepares the DocuSign package and sends it to the site signatory.",
    features: ["Signer selection", "Document attachment", "Message preparation", "Status progression to signature"],
  },
  email: {
    eyebrow: "External signer experience",
    title: "The signer receives the package in Outlook",
    narrative: "The external signer receives a clean email request with the DocuSign review action and agreement details.",
    action: "The signer opens the DocuSign request from Outlook.",
    features: ["Email-based signer entry", "DocuSign request delivery", "Recipient-friendly experience", "External collaboration without Salesforce access"],
  },
  signing: {
    eyebrow: "Electronic signature",
    title: "Complete signing through DocuSign",
    narrative: "DocuSign handles the signature ceremony while IQVIA CLM remains the system of record for lifecycle state and activation.",
    action: "The signer adopts a signature and completes the required signing step.",
    features: ["Guided signing", "Electronic consent", "Signer identity capture", "Signature completion"],
  },
  activation: {
    eyebrow: "Activation",
    title: "Return to the contract record with the agreement activated",
    narrative: "Once signature is complete, the contract status advances and obligations begin operating against the activated agreement.",
    action: "The user confirms the agreement is activated and ready for downstream tracking.",
    features: ["Lifecycle completion", "Activated contract record", "Obligation tracking", "Renewal readiness"],
  },
  analytics: {
    eyebrow: "Continuous insight",
    title: "Close the loop with portfolio analytics",
    narrative: "The final view returns to portfolio analytics so leadership can monitor throughput, value, risk, and renewal exposure across the contract estate.",
    action: "The team tracks the activated agreement as part of the broader IQVIA CLM portfolio.",
    features: ["Portfolio monitoring", "Risk reduction visibility", "Renewal exposure tracking", "Executive reporting"],
  },
};

const pathSteps = ["Intake", "Generated", "Draft", "In Approval", "Negotiating", "Awaiting Sig.", "Signed", "Activated", "Renewal"];

const el = {
  surface: document.getElementById("surface"),
  modalLayer: document.getElementById("modalLayer"),
  toast: document.getElementById("toast"),
  stepCounter: document.getElementById("stepCounter"),
  stepTitle: document.getElementById("stepTitle"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  tabs: {
    home: document.querySelector("[data-nav-home]"),
    contracts: document.querySelector("[data-nav-contracts]"),
    contract: document.querySelector("[data-nav-contract]"),
    word: document.querySelector("[data-nav-word]"),
    approval: document.querySelector("[data-nav-approval]"),
    esign: document.querySelector("[data-nav-esign]"),
  },
};

function html(strings, ...values) {
  return strings.map((s, i) => s + (values[i] ?? "")).join("");
}

function setSurface(markup, cls = "") {
  el.surface.className = `surface ${cls}`;
  el.surface.innerHTML = markup;
}

function setTabs(scene) {
  Object.values(el.tabs).forEach((tab) => tab.classList.remove("active"));
  const productNav = scene.nav !== "story" && scene.nav !== "external";
  el.tabs.contract.hidden = !["contract", "approval", "esign", "word"].includes(scene.nav);
  el.tabs.word.hidden = scene.nav !== "word";
  el.tabs.approval.hidden = scene.nav !== "approval";
  el.tabs.esign.hidden = scene.nav !== "esign";
  el.tabs.home.hidden = !productNav;
  el.tabs.contracts.hidden = !productNav;
  el.tabs.home.classList.toggle("active", scene.nav === "home");
  el.tabs.contracts.classList.toggle("active", false);
  el.tabs.contract.classList.toggle("active", scene.nav === "contract");
  el.tabs.word.classList.toggle("active", scene.nav === "word");
  el.tabs.approval.classList.toggle("active", scene.nav === "approval");
  el.tabs.esign.classList.toggle("active", scene.nav === "esign");
}

function iqviaMark() {
  return html`<div class="iqvia-mark"><span></span><strong>IQVIA</strong></div>`;
}

function processFlow() {
  const flow = [
    ["1", "Portfolio visibility", "See contract value, risk, cycle time, and priority work."],
    ["2", "Contract workspace", "Open the agreement record with history, status, and activity."],
    ["3", "Document authoring", "Create a controlled version and author in Word."],
    ["4", "Clause governance", "Insert approved language and capture reusable clauses."],
    ["5", "Obligations", "Convert commitments into owned, trackable work."],
    ["6", "Approval", "Route review and capture decision evidence."],
    ["7", "Signature", "Send the approved package for DocuSign execution."],
    ["8", "Activation", "Activate the contract and monitor downstream performance."],
  ];
  return html`
    <section class="story-screen process-screen">
      <div class="story-brand">${iqviaMark()}<span>IQVIA CLM lifecycle</span></div>
      <div class="process-hero">
        <p class="eyebrow">End-to-end contract operating model</p>
        <h1>One guided process from portfolio insight to activated agreement</h1>
        <p>Each product screen in this walkthrough is preceded by a short business readout, so the viewer understands the action, the Salesforce CLM capability, and the reason it matters before seeing the system.</p>
      </div>
      <div class="process-flow">
        ${flow.map(([no, title, copy]) => html`<article><b>${no}</b><h2>${title}</h2><p>${copy}</p></article>`).join("")}
      </div>
    </section>
  `;
}

function talkTrack(key) {
  const item = talkTracks[key] || talkTracks.portfolio;
  return html`
    <section class="story-screen talk-screen">
      <div class="story-brand">${iqviaMark()}<span>What happens next</span></div>
      <div class="talk-layout">
        <main>
          <p class="eyebrow">${item.eyebrow}</p>
          <h1>${item.title}</h1>
          <p class="talk-narrative">${item.narrative}</p>
          <div class="talk-action">
            <span>Next action</span>
            <strong>${item.action}</strong>
          </div>
        </main>
        <aside>
          <h2>CLM capabilities shown</h2>
          <div class="feature-list">
            ${item.features.map((feature) => `<div>${feature}</div>`).join("")}
          </div>
        </aside>
      </div>
    </section>
  `;
}

function storyContext() {
  return html`
    <section class="story-screen">
      <div class="story-brand">${iqviaMark()}</div>
      <div class="story-hero">
        <div>
          <p class="eyebrow">Clinical site agreement lifecycle</p>
          <h1>From portfolio risk to signed provider agreement in one guided flow</h1>
          <p>IQVIA contract teams need a single operating view to spot bottlenecks, open the right provider agreement, author controlled clauses, route approvals, send for signature, and activate obligations without leaving the platform story.</p>
        </div>
        <aside class="story-card">
          <h2>Today's scenario</h2>
          <ul>
            <li>A high-value provider agreement is delayed beyond target cycle time.</li>
            <li>Legal needs payment language inserted from the approved clause library.</li>
            <li>Operations needs obligations generated before approval and signature.</li>
            <li>The signer receives the package in Outlook and completes signing via DocuSign.</li>
          </ul>
        </aside>
      </div>
    </section>
  `;
}

function storyJourney() {
  return html`
    <section class="story-screen">
      <div class="story-brand">${iqviaMark()}<span>Storyboard map</span></div>
      <h1 class="story-title">What the walkthrough will show</h1>
      <div class="story-map">
        ${storyStep("1", "Command center", "Start with Analytics to see cycle time, value, risk, and contracts needing attention.")}
        ${storyStep("2", "Contract workspace", "Open the IQVIA provider agreement and review related history, details, documents, activity, and tasks.")}
        ${storyStep("3", "Authoring", "Launch Word to insert approved clauses, and mark contract text as reusable clause content for future use.")}
        ${storyStep("4", "Controls", "Generate obligations, submit approval, and capture approver comments in the request page.")}
        ${storyStep("5", "Signature", "Prepare the package, send via DocuSign, and view if signer receiving it over an email.")}
        ${storyStep("6", "Activation", "Return to IQVIA CLM with the contract activated and portfolio analytics updated.")}
      </div>
    </section>
  `;
}

function storyStep(no, title, copy) {
  return html`<article><b>${no}</b><h2>${title}</h2><p>${copy}</p></article>`;
}

function storyReadout() {
  return html`
    <section class="story-screen">
      <div class="story-brand">${iqviaMark()}<span>Readout guide</span></div>
      <h1 class="story-title">What to look for as the journey opens</h1>
      <div class="story-briefing">
        <article>
          <h2>Executive lens</h2>
          <p>The opening dashboard answers which contracts need attention, which dollars are exposed, and where cycle time is creating operational risk.</p>
        </article>
        <article>
          <h2>Contract team lens</h2>
          <p>The selected agreement moves from dashboard insight into a working contract record with details, document versioning, tasks, obligations, approval, and signature status.</p>
        </article>
        <article>
          <h2>Authoring lens</h2>
          <p>Word opens as the contract workspace for controlled clause insertion and reusable clause capture, while the Salesforce connector keeps the document synchronized with IQVIA CLM.</p>
        </article>
        <article>
          <h2>Closeout lens</h2>
          <p>Approvals, DocuSign routing, signer email receipt, activation, and portfolio analytics show how the process finishes with traceability.</p>
        </article>
      </div>
    </section>
  `;
}

function dashboard(focus = false) {
  return html`
    <section class="dashboard-shell">
      <div class="dashboard-top">
        <div>
          ${iqviaMark()}
          <h1>Contract Revenue Analysis</h1>
          <p>Bird's-eye view of healthcare provider agreements, cycle time, risk, and revenue exposure.</p>
        </div>
        <button class="primary">Open Contracts Workspace</button>
      </div>
      ${focus ? html`<div class="dashboard-callout"><strong>${data.contractNo} selected from Contracts That Need Attention</strong><span>Cycle time is above average and a payment clause variance requires authoring before approval.</span></div>` : ""}
      <div class="filter-row">
        <div>Contract Type<br><strong>Clinical Site</strong></div>
        <div>Region<br><strong>APAC</strong></div>
        <div>Therapeutic Area<br><strong>All</strong></div>
        <div>Time Period<br><strong>Current Year</strong></div>
        <div>Compare To<br><strong>Previous Year</strong></div>
      </div>
      <div class="metric-row">
        ${metric("Initiated Contracts", "7.3k", "-21.8%")}
        ${metric("Active Contract Value", "$83.1M", "-20.0%")}
        ${metric("Draft Contract Value", "$77.7M", "-27.1%")}
        ${metric("At-Risk Obligations", "128", "+8.4%")}
      </div>
      <div class="dashboard-grid">
        <div class="dashboard-tile-grid">
        <section class="analytics-card">
          <h2>Contracts Exceeding Average Completion Time</h2>
          <div class="horizontal-chart">
            ${hbar("00020537", 96, "235")}
            ${hbar("00021091", 92, "228")}
            ${hbar(data.contractNo, 88, "218")}
            ${hbar("00019811", 84, "214")}
            ${hbar("00020686", 80, "210")}
            <i class="average-line"></i>
          </div>
        </section>
        <section class="analytics-card">
          <h2>Contracts by Renewal Date</h2>
          <div class="bubble-chart">
            <span style="left:18%;bottom:32%;--c:#55b6d6"></span>
            <span style="left:42%;bottom:47%;--c:#e66a45"></span>
            <span class="${focus ? "pulse" : ""}" style="left:58%;bottom:63%;--c:#f5b64c"></span>
            <span style="left:78%;bottom:74%;--c:#75b58b"></span>
          </div>
          <div class="legend"><b></b>Less than 30 days <b></b>30 to 60 days <b></b>60 to 90 days</div>
        </section>
        <section class="analytics-card">
          <h2>Cycle Time by Stage</h2>
          ${stageRow("Intake", "2.4 days", 22)}${stageRow("Authoring", "8.7 days", 66)}${stageRow("Approval", "4.1 days", 38)}${stageRow("Signature", "3.2 days", 31)}
        </section>
        <section class="analytics-card">
          <h2>Today's Work Queue</h2>
          ${queueItem("Review clause variance", data.contractNo, "Due today")}
          ${queueItem("Approve obligation setup", "00012069", "Due tomorrow")}
          ${queueItem("Follow up with signer", "00013722", "Overdue")}
        </section>
        </div>
        <aside class="attention-panel">
          <h2>Contracts That Need Attention</h2>
          ${attention(data.contractNo, data.account, "Draft", true)}
          ${attention("00012069", "Canterbury Health Services", "In Approval", false)}
          ${attention("00013722", "Southern Cross Diagnostics", "Awaiting Signature", false)}
          <div class="assistant-card">
            <h3>Assistant</h3>
            <p>3 contracts need action today. Start with ${data.contractNo} because cycle time and clause review are both flagged.</p>
          </div>
        </aside>
      </div>
      <div class="dashboard-deep-grid">
        <section class="analytics-card">
          <h2>Cycle Time by Stage</h2>
          ${stageRow("Intake", "2.4 days", 22)}${stageRow("Authoring", "8.7 days", 66)}${stageRow("Approval", "4.1 days", 38)}${stageRow("Signature", "3.2 days", 31)}
        </section>
        <section class="analytics-card">
          <h2>Today's Work Queue</h2>
          ${queueItem("Review clause variance", data.contractNo, "Due today")}
          ${queueItem("Approve obligation setup", "00012069", "Due tomorrow")}
          ${queueItem("Follow up with signer", "00013722", "Overdue")}
        </section>
        <section class="analytics-card">
          <h2>Renewal Exposure</h2>
          <div class="renewal-ring"><span>$24.6M</span></div>
          <p class="helper-copy">Provider contracts renewing in the next 90 days with open obligations or incomplete signature data.</p>
        </section>
      </div>
    </section>
  `;
}

function stageRow(label, value, pct) {
  return html`<div class="stage-row"><span>${label}</span><b><i style="width:${pct}%"></i></b><em>${value}</em></div>`;
}

function queueItem(task, contract, due) {
  return html`<div class="queue-item"><strong>${task}</strong><span>${contract}</span><em>${due}</em></div>`;
}

function metric(label, value, delta) {
  return html`<div class="metric"><span>${label}</span><strong>${value}</strong><em>${delta} vs compare period</em></div>`;
}

function hbar(label, width, value) {
  return html`<div class="hbar"><span>${label}</span><b style="width:${width}%"></b><em>${value}</em></div>`;
}

function attention(no, name, status, active) {
  return html`
    <div class="attention ${active ? "selected" : ""}">
      <strong>${no}</strong><span>${status}</span>
      <p>${name}</p>
      <small>Created on: 16 May 2026 | 218 days open</small>
    </div>
  `;
}

function recordPage(tab = "Related", status = "Draft", path = 2) {
  const body = tab === "Details" ? detailsPanel() : tab === "Obligations" ? obligationsPanel() : tab === "Documents" ? documentsPanel() : relatedPanel();
  return html`
    ${recordHero(status)}
    ${pathRow(path)}
    <section class="record-grid">
      <article class="record-main">
        <div class="record-tabs">
          ${tabButton("Related", tab)}${tabButton("Details", tab)}${tabButton("Documents", tab)}${tabButton("Obligations", tab)}
        </div>
        ${body}
      </article>
      ${activityPanel()}
    </section>
  `;
}

function recordHero(status) {
  return html`
    <section class="record-hero">
      <div class="record-title">
        <div class="record-icon">C</div>
        <div><span>Contract</span><h1>${data.contractNo}</h1></div>
      </div>
      <div class="record-fields">
        <div><span>Account Name</span><strong>${data.account}</strong></div>
        <div><span>Status</span><strong>${status}</strong></div>
        <div><span>Contract Start Date</span><strong>${data.start}</strong></div>
        <div><span>Contract End Date</span><strong>${data.end}</strong></div>
        <div><span>Contract Term (months)</span><strong>${data.term}</strong></div>
      </div>
      <div class="record-actions"><button>Edit</button><button>Delete</button><button>Clone</button></div>
    </section>
  `;
}

function pathRow(current) {
  return html`
    <section class="path-row">
      <div class="path">${pathSteps.map((step, i) => `<span class="${i < current ? "done" : i === current ? "current" : ""}">${i < current ? "&#10003;" : step}</span>`).join("")}</div>
      <button class="primary">Mark Status as Complete</button>
    </section>
  `;
}

function tabButton(label, active) {
  return html`<button class="${label === active ? "active" : ""}">${label}</button>`;
}

function relatedPanel() {
  return html`
    <section class="document-summary">
      <div class="section-icon">C</div>
      <div>
        <h2>Contract Document</h2>
        <div class="summary-fields">
          <div><span>Created By</span>${data.owner}</div><div><span>Creation Method</span>Import</div><div><span>Version Number</span>1</div><div><span>Status</span>Active</div>
        </div>
      </div>
      <button class="primary view-doc-btn">View Contract Document</button>
    </section>
    <section class="history-card">
      <h2>Contract History (6+)</h2>
      <table>
        <tr><th>Date</th><th>Field</th><th>User</th><th>Original Value</th><th>New Value</th></tr>
        <tr><td>16/05/2026, 9:23 pm</td><td>Status</td><td>${data.owner}</td><td>Activated</td><td>Draft</td></tr>
        <tr><td>16/05/2026, 8:00 pm</td><td>Status</td><td>${data.owner}</td><td>Awaiting Signature</td><td>Signature Declined</td></tr>
        <tr><td>16/05/2026, 7:44 pm</td><td>Contract Generated</td><td>${data.owner}</td><td></td><td>Version 1</td></tr>
      </table>
    </section>
  `;
}

function detailsPanel() {
  return html`
    <section class="details-panel">
      ${detailSection("Contract Information", [
        ["Contract Owner", data.owner], ["Contract Number", data.contractNo], ["Account Name", data.account], ["Status", "Draft"],
        ["Contract Start Date", data.start], ["Contract End Date", data.end], ["Contract Term (months)", data.term], ["Owner Expiration Notice", "90 days"]
      ])}
      ${detailSection("Description Information", [["Special Terms", "Site payment milestone terms apply"], ["Description", data.contractName]])}
      ${detailSection("Signature Information", [["Customer Signed By", data.signer], ["Company Signed By", data.approver], ["Customer Signed Date", ""], ["Company Signed Date", ""]])}
    </section>
  `;
}

function detailSection(title, rows) {
  return html`
    <div class="detail-section"><h3>${title}</h3><div class="detail-grid">
      ${rows.map(([k, v]) => `<div><span>${k}</span><strong>${v || "--"}</strong></div>`).join("")}
    </div></div>
  `;
}

function documentsPanel() {
  return html`
    <section class="documents-workspace">
      <aside class="doc-left">
        <div class="input-card"><label>Version</label><div>Version 1</div><label>Action</label><div>Select...</div></div>
        <div class="mini-card"><h3>Version Details</h3><p><span>Creation Method</span>Import</p><p><span>Status</span>Active</p><p><span>Last Modified On</span>16/05/2026</p></div>
        <div class="mini-card"><h3>Contract Attachments</h3><div class="upload">Upload Files or drop files</div></div>
        <div class="mini-card clause-mini"><span></span><strong>Associated Clauses</strong><button class="primary">View Clauses</button></div>
      </aside>
      <section class="doc-reader">
        <div class="doc-reader-head"><h2>IQVIA Clinical Trial Site Agreement</h2><button>Open in Word for web</button><button class="primary">Submit for Approval</button></div>
        <div class="doc-version-row"><strong>Version 1</strong><span>${data.owner}, 16 May 2026</span><a>View Documents</a><button>lock</button><button>Check In</button></div>
        <div class="document-scroll">
          ${contractPageOne()}
          ${contractPageTwo()}
          ${contractPageThree()}
        </div>
      </section>
    </section>
  `;
}

function contractPageOne() {
  return html`<div class="pdf-contract">
    ${iqviaMark()}
    <h3>Clinical Trial Site Agreement</h3>
    <table>
      <tr><th>Site</th><td>${data.account}</td><th>Sponsor</th><td>IQVIA</td></tr>
      <tr><th>Study</th><td>Cardiology Outcomes Registry</td><th>Country</th><td>New Zealand</td></tr>
      <tr><th>Effective Date</th><td>${data.start}</td><th>Expiry Date</th><td>${data.end}</td></tr>
    </table>
    <p>Provider agrees to perform trial startup, patient enrollment support, regulatory documentation, payment reconciliation, and audit cooperation in accordance with the study protocol.</p>
    <h4>1. Scope of Services</h4>
    <p>The site will support study activation, subject enrollment, source documentation, safety reporting, and closeout activities. IQVIA will coordinate study milestones, payment events, and document completeness requirements through IQVIA CLM.</p>
  </div>`;
}

function contractPageTwo() {
  return html`<div class="pdf-contract">
    <h3>Payment and Compliance Terms</h3>
    <p>Payment Terms: IQVIA shall pay approved site invoices within forty-five (45) days after receipt of a complete and undisputed invoice.</p>
    <p>The provider must maintain current registration, insurance evidence, ethics approvals, delegated authority logs, and inspection readiness documents for the full contract term.</p>
    <table>
      <tr><th>Milestone</th><th>Owner</th><th>Due Date</th><th>Status</th></tr>
      <tr><td>Site activation packet</td><td>${data.owner}</td><td>01/07/2025</td><td>Complete</td></tr>
      <tr><td>Payment clause approval</td><td>${data.approver}</td><td>18/05/2026</td><td>Pending</td></tr>
      <tr><td>Signature package</td><td>${data.signer}</td><td>20/05/2026</td><td>Not sent</td></tr>
    </table>
  </div>`;
}

function contractPageThree() {
  return html`<div class="pdf-contract signature-page">
    <h3>Signature Page</h3>
    <div class="signature-grid">
      <div><strong>For Site</strong><span>Signature</span><span>Name: ${data.signer}</span><span>Title: Principal Investigator</span><span>Date</span></div>
      <div><strong>For IQVIA</strong><span>Signature</span><span>Name: ${data.approver}</span><span>Title: Contract Approver</span><span>Date</span></div>
    </div>
  </div>`;
}

function obligationsPanel() {
  return html`
    <section class="obligation-list">
      <div class="ob-tabs"><button class="active">All</button><button>Compliant</button><button>Non-Compliant</button><button>At Risk</button></div>
      <div class="ob-header"><div><h3>All Obligations</h3><p>3 items | Filtered by All Obligations | Updated a few seconds ago</p></div><button class="primary">+ New Obligation</button></div>
      ${obligation("MCNZ Registration Maintenance", "Compliant", "Provider must maintain current registration and insurance.", "30/06/2026", "good")}
      ${obligation("Prior Approval SLA - Elective Orthopaedic Surgery", "At Risk", "Insurer must process and respond within agreed service level.", "30/06/2026", "warn")}
      ${obligation("CPI Rate Review", "On Hold", "Actuarial team must complete pricing review before renewal.", "30/06/2026", "neutral")}
    </section>
  `;
}

function obligation(name, status, description, end, cls) {
  return html`
    <div class="obligation">
      <div><strong>${name}</strong> <span>On Hold</span></div><em class="${cls}">${status}</em>
      <p><span>Assignee</span>${data.owner}</p><p><span>Party</span>Other Party</p><p><span>Description</span>${description}</p><p><span>End Date</span>${end}</p>
    </div>
  `;
}

function activityPanel() {
  return html`
    <aside class="activity">
      <div class="activity-tabs"><button class="active">Activity</button><button>Chatter</button></div>
      <div class="activity-compose-tabs"><button class="active">New Task</button><button>New Event</button><button>Email</button><button>More</button></div>
      <div class="activity-composer"><input placeholder="Create a task..."><button class="primary">Add</button></div>
      <div class="activity-filter">Filters: All time | All activities | All types <button>filter</button></div>
      <div class="timeline-section"><span>Next Steps</span><button>More Steps</button></div>
      <div class="timeline">
        ${timelineItem("event", "Provider negotiation checkpoint", "1:00 PM | May 24", "You have an upcoming event")}
        ${timelineItem("task", "Send contract to site signatory", "May 3", `You have an upcoming task about ${data.account}`)}
      </div>
      <div class="timeline-section"><span>Past Activities</span></div>
      <div class="timeline past">
        ${timelineItem("call", "Call", "Today", `You logged a call about ${data.account}`)}
        ${timelineItem("task", "Meeting to review contract language", "Apr 26", "You had a task")}
        ${timelineItem("event", "Call about proposal", "1:00 PM | Mar 18", `You had an event about ${data.account}`)}
      </div>
      <button class="load-more">Load More Past Activities</button>
    </aside>
  `;
}

function timelineItem(type, title, date, copy) {
  return html`<article class="timeline-item ${type}"><i></i><div><strong>${title}</strong><p>${copy}</p></div><time>${date}</time><button aria-label="More activity options"></button></article>`;
}

function wordView() {
  return html`
    <section class="word-view">
      <header class="word-appbar">
        <div class="word-file">
          <span class="word-waffle"></span>
          <b>W</b>
          <span>${data.contractName}_${data.contractNo}.docx</span>
          <em>Saved to OneDrive</em>
        </div>
        <div class="word-search">Search for tools, help, and more (Alt + Q)</div>
        <div class="word-actions"><button>Comments</button><button>Catch up</button><button>Editing</button><button class="primary">Share</button></div>
      </header>
      <nav class="word-tabs">
        <strong>File</strong><strong class="active">Home</strong><span>Insert</span><span>Layout</span><span>References</span><span>Review</span><span>View</span><span>Help</span>
      </nav>
      <div class="word-ribbon">
        <div class="ribbon-group clipboard"><button>Paste</button><span>Clipboard</span></div>
        <div class="ribbon-group font-tools"><select><option>Calibri (Body)</option></select><select><option>11</option></select><button>B</button><button>I</button><button>U</button><button>A</button><button>ab</button><span>Font</span></div>
        <div class="ribbon-group paragraph-tools"><button>Bullets</button><button>1 2 3</button><button>Align</button><button>Indent</button><span>Paragraph</span></div>
        <div class="ribbon-group styles"><button>Normal</button><span>Styles</span></div>
        <div class="ribbon-group editing-tools"><button>Find</button><button>Replace</button><button>Select</button><span>Editing</span></div>
        <div class="ribbon-group addin-tools"><button>Dictate</button><button>Editor</button><button>Add-ins</button><button>Designer</button><button>Copilot</button><button>Salesforce Contracts Connector for Word</button><span>Add-ins</span></div>
      </div>
      <div class="word-workbench">
        <main class="word-canvas">
          <article class="word-page">
            <div class="word-page-logo">${iqviaMark()}</div>
            <h1>Clinical Trial Site Agreement</h1>
            <table><tr><th>IQVIA Contract Information</th><th>Site Contact Information</th></tr><tr><td>Study: Cardiology Outcomes Registry</td><td>Name: ${data.signer}</td></tr><tr><td>Sponsor: IQVIA</td><td>Site: ${data.account}</td></tr><tr><td>Contract No: ${data.contractNo}</td><td>Country: New Zealand</td></tr></table>
            <p>This Clinical Trial Site Agreement governs startup activities, subject enrollment support, regulatory document maintenance, investigator payment terms, and inspection readiness obligations.</p>
            <h2>Payment Terms</h2>
            <p class="selected-clause">IQVIA shall pay approved site invoices within forty-five (45) days after receipt of a complete and undisputed invoice.</p>
            <h2>Reusable Clause Candidate</h2>
            <p>The selected payment text is marked for reuse so future New Zealand provider agreements can start with approved language.</p>
            <table><tr><th>AGREED</th><th>AGREED</th></tr><tr><td>Site<br>By: {{siteSigner}}</td><td>IQVIA<br>By: {{companySigner}}</td></tr><tr><td>Name: ${data.signer}</td><td>Name: ${data.approver}</td></tr><tr><td>Date: {{signedDate}}</td><td>Date: {{signedDate}}</td></tr></table>
          </article>
        </main>
        <aside class="connector-panel">
          <h2>Salesforce Contracts Connector for Word</h2>
          <div class="connector-top-actions"><button class="active">Contract Authoring</button><button>Check In</button></div>
          <div class="connector-tabs"><button class="active">Document</button><button>Clauses</button><button>Properties</button></div>
          <label>Clause action</label>
          <button class="primary">Insert from Clause Library</button>
          <button>Create New Clause</button>
          <button>Mark as Clause</button>
          <div class="connector-status"><strong>Version 2</strong><span>Checked out for authoring</span><span>Ready to sync with IQVIA CLM</span></div>
        </aside>
      </div>
    </section>
  `;
}

function approvalView() {
  return html`
    <section class="approval-workitem">
      <div class="approval-record-head">
        <div class="approval-icon">A</div>
        <div><span>Approval Work Item</span><h1>IQVIA Site Agreement Approval</h1></div>
      </div>
      <div class="approval-summary">
        <div><span>Related Record Object Name</span><strong>Contract</strong></div>
        <div><span>Status</span><strong>Approved</strong></div>
        <div><span>Assigned To</span><strong>${data.approver}</strong></div>
        <div><span>Reviewed By</span><strong>${data.approver}</strong></div>
        <div><span>Reviewed Date</span><strong>18/05/2026, 9:29 AM</strong></div>
      </div>
      <article class="approval-details-card">
        <div class="record-tabs"><button>Related</button><button class="active">Details</button></div>
        <div class="approval-detail-grid">
          <div>
            ${approvalField("Approval Submission", "AS-00000102")}
            ${approvalField("Related Record Object Name", "Contract")}
            ${approvalField("Status", "Approved")}
            ${approvalField("Reviewed By", data.approver)}
            ${approvalField("Comments", "Looks good. Approved.")}
          </div>
          <div>
            ${approvalField("Related Record", data.contractName)}
            ${approvalField("Assigned To", data.approver)}
            ${approvalField("Orchestration Work Item", "00000102")}
            ${approvalField("Reviewed Date", "18/05/2026, 9:29 AM")}
            ${approvalField("Approval Condition Name", "Legal and Operations Approval")}
          </div>
        </div>
      </article>
    </section>
  `;
}

function approvalField(label, value) {
  return html`<div class="approval-field"><span>${label}</span><strong>${value}</strong></div>`;
}

function esignSetup() {
  return html`
    ${recordHero("Awaiting Signature")}
    ${pathRow(5)}
    <section class="esign-page">
      <h2>Choose Signers</h2>
      <div class="recipient-row"><strong>${data.signer}</strong><span>${data.signer.toLowerCase().replaceAll(" ", ".")}@provider.example</span><button>Signer 1</button></div>
      <h2>Message To All Recipients</h2>
      <label>Email Subject</label><div class="field-box">Please review and sign: ${data.contractName}</div>
      <label>Email Message</label><div class="message-box">Hello ${data.signer}, the IQVIA clinical trial site agreement is ready for your electronic signature. Please review the document and sign.</div>
      <h2>Attach Document</h2><div class="recipient-row"><strong>IQVIA Clinical Trial Site Agreement.docx</strong><span>Version 2</span><button class="primary">Send</button></div>
    </section>
  `;
}

function outlookView() {
  return html`
    <section class="outlook">
      <header><b>Outlook</b><div>Search mail</div><button>Meet</button><button>Settings</button><div class="mail-avatar"></div></header>
      <aside><button class="compose">New mail</button><b>Inbox</b><span>Drafts</span><span>Sent Items</span><span>Deleted Items</span><span>Archive</span></aside>
      <main>
        <div class="mail-toolbar">Reply Forward Archive Report Delete Mark unread Categorize More</div>
        <h1>${data.owner} has requested your signature on a document</h1>
        <p><strong>${data.owner} via DocuSign</strong> &lt;dse@docusign.net&gt; <span>Today, 2:26 PM</span></p>
        <article class="docusign-email outlook-card">
          <h2>DocuSign</h2>
          <div><b>document</b><p>${data.owner} sent you a document to review and sign.</p><button>REVIEW DOCUMENT</button></div>
          <p><strong>${data.owner}</strong><br>${data.owner.toLowerCase().replaceAll(" ", ".")}@iqvia.com</p>
          <p>${data.signer},</p>
          <p>Please review and sign ${data.contractName}.pdf</p>
          <p>Thank you,<br>${data.owner}</p>
        </article>
      </main>
    </section>
  `;
}

function docusignView() {
  return html`
    <section class="docusign">
      <header><span>Select the sign field to create and add your signature</span><button>FINISH</button><button>OTHER ACTIONS</button></header>
      <main>
        <article class="sign-doc">
          ${iqviaMark()}
          <h2>Clinical Trial Site Agreement</h2>
          <p>${data.account}</p>
          <div class="signature-area"><button>SIGN</button><span>By: Signature</span><span>Name: ${data.signer}</span><span>Date: 18/05/2026</span></div>
        </article>
      </main>
    </section>
  `;
}

function analyticsView() {
  return dashboard(true).replace("Contract Revenue Analysis", "Portfolio Analytics");
}

function modal(type) {
  if (type === "checkout") {
    return html`<div class="modal"><h2>Check Out Document Version 2?</h2><p>A new contract document version 2 is created and the current version 1 becomes inactive.</p><label><input type="radio" checked> Modify Contract in Microsoft 365 editor</label><label><input type="radio"> Generate Contract</label><label><input type="radio"> Import Contract</label><footer><button>Cancel</button><button class="primary">Check Out</button></footer></div>`;
  }
  if (type === "openingWord") {
    return html`<div class="modal"><h2>Opening document in Word for web</h2><div class="launch-loader"></div><p>The authored contract version is opening in Microsoft 365 with the Salesforce Contracts Connector available for clause actions.</p><footer><button>Cancel</button><button class="primary">Continue</button></footer></div>`;
  }
  if (type === "clauseLibrary") {
    return html`<div class="modal large"><h2>Search Clause Library</h2><div class="clause-modal"><aside><div>All</div><div>payment</div><p>Use filters to refine your clause search across approved IQVIA contract language.</p></aside><main><div><strong>Payment Terms - Net 45</strong><span>Version 1</span><button>select</button></div><div><strong>Subject Data Processing</strong><span>Version 3</span><button>select</button></div><section><b>Preview - Main Clause</b><p>IQVIA shall pay approved site invoices within forty-five (45) days after receipt of a complete and undisputed invoice.</p></section></main></div><footer><button>Cancel</button><button class="primary">Insert Clause</button></footer></div>`;
  }
  if (type === "markClause") {
    return html`<div class="modal"><h2>Mark as Clause</h2><label>Clause Name</label><div class="field-box">Payment Terms - Net 45</div><label><input type="checkbox" checked> Use Clause Name</label><footer><button>Cancel</button><button class="primary">Mark as Clause</button></footer></div>`;
  }
  if (type === "checkinWord") {
    return html`<div class="modal"><h2>Checking in contract document version 2</h2><p>The authored contract document will sync back to Salesforce Contracts with current clause and obligation properties.</p><footer><button>Cancel</button><button class="primary">Check In</button></footer></div>`;
  }
  if (type === "approve") {
    return html`<div class="modal"><h2>Approve Contract</h2><label>Comments</label><textarea>Approved. Clause language, obligations, and signature package are ready.</textarea><footer><button>Cancel</button><button class="primary">Approve</button></footer></div>`;
  }
  if (type === "adoptSignature") {
    return html`<div class="modal docusign-modal"><h2>Adopt Your Signature</h2><p>Confirm your name, initials, and signature.</p><div class="signature-form"><label>Full Name</label><div>${data.signer}</div><label>Initials</label><div>JS</div></div><div class="signature-preview">DocuSigned by:<br><strong>Jake Signer</strong></div><footer><button class="yellow">ADOPT AND SIGN</button><button>CANCEL</button></footer></div>`;
  }
  return "";
}

function render() {
  const scene = steps[state.index];
  document.getElementById("app").classList.toggle("external-mode", scene.nav === "external");
  document.getElementById("app").classList.toggle("story-mode", scene.nav === "story");
  document.getElementById("app").classList.toggle("office-mode", scene.nav === "word");
  setTabs(scene);
  if (scene.view === "dashboard") setSurface(dashboard(false), "dashboard-surface");
  if (scene.view === "dashboardFocus") setSurface(dashboard(true), "dashboard-surface");
  if (scene.view === "recordRelated") setSurface(recordPage("Related", scene.status, scene.path), "record-surface");
  if (scene.view === "recordDetails") setSurface(recordPage("Details", scene.status, scene.path), "record-surface");
  if (scene.view === "recordDocument") setSurface(recordPage("Documents", scene.status, scene.path), "record-surface");
  if (scene.view === "recordObligations") setSurface(recordPage("Obligations", scene.status, scene.path), "record-surface");
  if (scene.view === "word") setSurface(wordView(), "word-surface");
  if (scene.view === "approval") setSurface(approvalView(), "record-surface");
  if (scene.view === "esignSetup") setSurface(esignSetup(), "record-surface");
  if (scene.view === "processFlow") setSurface(processFlow(), "story-surface");
  if (scene.view === "talkTrack") setSurface(talkTrack(scene.talk), "story-surface");
  if (scene.view === "storyContext") setSurface(storyContext(), "story-surface");
  if (scene.view === "storyJourney") setSurface(storyJourney(), "story-surface");
  if (scene.view === "storyReadout") setSurface(storyReadout(), "story-surface");
  if (scene.view === "outlook") setSurface(outlookView(), "external-surface");
  if (scene.view === "docusign") setSurface(docusignView(), "external-surface");
  if (scene.view === "analytics") setSurface(analyticsView(), "dashboard-surface");

  el.modalLayer.hidden = !scene.modal;
  el.modalLayer.innerHTML = scene.modal ? modal(scene.modal) : "";
  el.toast.hidden = !scene.toast;
  el.toast.textContent = scene.toast || "";
  el.stepCounter.textContent = `${state.index + 1} of ${steps.length}`;
  el.stepTitle.textContent = scene.title;
  el.prevBtn.disabled = state.index === 0;
  el.nextBtn.textContent = state.index === steps.length - 1 ? "Finish" : "Next step";
}

el.nextBtn.addEventListener("click", () => {
  if (state.index < steps.length - 1) {
    state.index += 1;
    render();
  }
});

el.prevBtn.addEventListener("click", () => {
  if (state.index > 0) {
    state.index -= 1;
    render();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" && state.index < steps.length - 1) {
    state.index += 1;
    render();
  }
  if (event.key === "ArrowLeft" && state.index > 0) {
    state.index -= 1;
    render();
  }
});

render();
