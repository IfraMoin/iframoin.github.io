"use strict";
const config = window.PORTFOLIO || {};
document.querySelectorAll("[data-social]").forEach(link => {
  const key = link.dataset.social;
  if (Object.prototype.hasOwnProperty.call(config, key)) {
    const value = config[key];
    if (value) link.href = key === "email" ? "mailto:" + value : value;
    else link.hidden = true;
  }
});
if (config.resume) {
  document.querySelectorAll(".cv-view,.cv-download").forEach(link => { link.href = config.resume; });
}
document.querySelectorAll("[data-repo]").forEach(a => {
  const url = config.repositories?.[a.dataset.repo];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; }
});
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("print").addEventListener("click", () => window.print());

// Original synthetic fixture from the DataPilot prototype. No network calls.
const rows = [
  ["001","North","Web",120,80],["002","North","Store",180,130],
  ["003","South","Web",90,65],["004","South","Store",110,75],
  ["005","North","Web",150,100],["006","West","Store",200,135],
  ["007","West","Web",100,80],["008","South","Web",null,45],
  ["009",null,"Store",70,50],["010","North","Store",130,95]
].map(([order_id,region,channel,revenue,cost]) => ({order_id,region,channel,revenue,cost}));
const plans = {
  region:{operation:"sum",column:"revenue",group_by:["region"],filters:[]},
  web:{operation:"mean",column:"revenue",group_by:[],filters:[{column:"channel",op:"eq",value:"Web"}]},
  missing:{operation:"count_rows",column:null,group_by:[],filters:[{column:"revenue",op:"is_null",value:null}]},
  max:{operation:"max",column:"revenue",group_by:[],filters:[]}
};
function makeTable(headers, values, cls="demo-table"){
  const table=document.createElement("table");table.className=cls;
  const head=table.createTHead().insertRow();
  headers.forEach(h=>{const th=document.createElement("th");th.scope="col";th.textContent=h;head.append(th);});
  const body=table.createTBody();
  values.forEach(r=>{const tr=body.insertRow();r.forEach(value=>tr.insertCell().textContent=value===null?"Missing":typeof value==="number"?value.toLocaleString("en-US",{maximumFractionDigits:4}):String(value));});
  return table;
}
document.getElementById("fixture").append(makeTable(Object.keys(rows[0]),rows.map(r=>Object.values(r)),"fixture-table"));
function execute(plan){
  const selected=rows.filter(row=>plan.filters.every(f=>f.op==="is_null"?row[f.column]===null:row[f.column]===f.value));
  const groups=new Map();
  if(!plan.group_by.length)groups.set("Result", selected);
  else for(const row of selected){const key=row[plan.group_by[0]];if(!groups.has(key))groups.set(key,[]);groups.get(key).push(row);}
  const results=[];
  for(const [key,group] of groups){
    const nums=group.map(r=>r[plan.column]).filter(v=>v!==null);
    let value;
    if(plan.operation==="count_rows")value=group.length;
    else if(!nums.length)value=null;
    else if(plan.operation==="sum")value=nums.reduce((a,b)=>a+b,0);
    else if(plan.operation==="mean")value=nums.reduce((a,b)=>a+b,0)/nums.length;
    else value=Math.max(...nums);
    results.push([key,value]);
  }
  return results;
}
// The homepage chart and interactive results are drawn from the same fixture.
function renderBars(target, results) {
  target.replaceChildren();
  const sorted = [...results].sort((a,b) => b[1]-a[1]);
  const max = Math.max(1, ...sorted.map(([,value]) => value ?? 0));
  const chart = document.createElement("div");
  chart.className = "bar-chart";
  for (const [label,value] of sorted) {
    const row = document.createElement("div"); row.className = "bar-row";
    const name = document.createElement("span"); name.className = "bar-label"; name.textContent = label===null ? "Missing" : String(label);
    const track = document.createElement("span"); track.className = "bar-track"; track.setAttribute("aria-hidden","true");
    const fill = document.createElement("span"); fill.className = "bar-fill"; fill.style.width = Math.max(0, (value ?? 0) / max * 100) + "%";
    track.append(fill);
    const number = document.createElement("span"); number.className = "bar-value"; number.textContent = value===null ? "Missing" : value.toLocaleString("en-US",{maximumFractionDigits:4});
    row.append(name,track,number); chart.append(row);
  }
  target.append(chart);
}
function renderScalar(target, label, value) {
  const metric = document.createElement("div"); metric.className = "metric-visual";
  const number = document.createElement("span"); number.className = "metric-number";
  number.textContent = value===null ? "Missing" : value.toLocaleString("en-US",{maximumFractionDigits:4});
  const caption = document.createElement("span"); caption.className = "metric-caption"; caption.textContent = label;
  metric.append(number, caption); target.append(metric);
}
const scalarLabels = {web:"Average Web revenue",missing:"Rows with missing revenue",max:"Maximum order revenue"};
renderBars(document.getElementById("feature-chart"),execute(plans.region));
function run(){
  const selected=document.getElementById("question").value;
  const plan=plans[selected], status=document.getElementById("demo-status"), output=document.getElementById("output"), note=document.getElementById("demo-verification"), chart=document.getElementById("result-chart");
  output.replaceChildren(); chart.replaceChildren();
  if(!plan){
    status.textContent="Unsupported";status.classList.add("warn");
    document.getElementById("plan").textContent="No supported aggregate plan.";
    output.textContent="Abstained: forecasting requires a different tool.";
    const message = document.createElement("div"); message.className="abstain-visual"; message.textContent="Abstained — forecasting requires a different tool."; chart.append(message);
    note.textContent="This demonstrates the intended abstention behaviour of the prototype.";return;
  }
  status.textContent="Computed";status.classList.remove("warn");
  document.getElementById("plan").textContent=JSON.stringify(plan,null,2);
  const results = execute(plan);
  if (plan.group_by.length) renderBars(chart, results);
  else renderScalar(chart, scalarLabels[selected], results[0][1]);
  output.append(makeTable([plan.group_by[0]||"Metric","Value"],results));
  note.textContent="✓ Computed locally in JavaScript. The Python project performs independent numerical verification.";
}
document.getElementById("run-query").addEventListener("click", run);
run();
