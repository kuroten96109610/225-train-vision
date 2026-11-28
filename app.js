const initialStations = [
  {name:"姫路", kana:"ひめじ", en:"Himeji", code:"A85"},
  {name:"加古川", kana:"かこがわ", en:"Kakogawa", code:"A79"},
  {name:"西明石", kana:"にしあかし", en:"Nishi-Akashi", code:"A74"},
  {name:"明石", kana:"あかし", en:"Akashi", code:"A73"},
  {name:"神戸", kana:"こうべ", en:"Kobe", code:"A63"},
  {name:"三ノ宮", kana:"さんのみや", en:"Sannomiya", code:"A61"},
  {name:"芦屋", kana:"あしや", en:"Ashiya", code:"A54"},
  {name:"尼崎", kana:"あまがさき", en:"Amagasaki", code:"A49"},
  {name:"大阪", kana:"おおさか", en:"Osaka", code:"A47"}
];
let stations = [...initialStations];
let current = 0;
let timer = null;
let language = "ja";

const $ = id => document.getElementById(id);
const valueFor = station => language === "en" ? station.en : language === "kana" ? station.kana : station.name;

function render() {
  const here = stations[current];
  const next = stations[Math.min(current + 1, stations.length - 1)];
  const final = current === stations.length - 1;
  $("currentStation").textContent = valueFor(here);
  $("followingStation").textContent = final ? "到着" : valueFor(next);
  $("stationCount").textContent = `${current + 1} / ${stations.length}`;
  $("screenTitle").textContent = final ? "終点　大阪" : `次は　${valueFor(next)}`;
  $("screenTitleEn").textContent = final ? "Final stop: Osaka" : `Next: ${next.en}`;
  $("nextStation").textContent = final ? "大阪 到着" : valueFor(next);
  $("nextStationEn").textContent = final ? "Arriving at Osaka" : next.en;
  $("status").textContent = final ? "終着駅" : (timer ? "自動進行中" : "停車中");
  $("nextBtn").disabled = final;
  $("prevBtn").disabled = current === 0;
  $("stationTrack").innerHTML = stations.map((s,i) => `
    <div class="station ${i < current ? "passed" : ""} ${i === current ? "current" : ""}">
      <span class="dot"></span>${valueFor(s)}<span class="code">${s.code}</span>
    </div>`).join("");
  $("destination").textContent = $("destinationInput").value || "大阪";
}
function stopAuto() {
  if (timer) clearInterval(timer);
  timer = null;
  $("playBtn").textContent = "▶ 自動進行";
  render();
}
function advance() {
  if (current < stations.length - 1) current++;
  if (current === stations.length - 1) stopAuto();
  render();
}
$("nextBtn").addEventListener("click", advance);
$("prevBtn").addEventListener("click", () => { stopAuto(); current = Math.max(0,current-1); render(); });
$("playBtn").addEventListener("click", () => {
  if (timer) { stopAuto(); return; }
  if (current >= stations.length - 1) current = 0;
  $("playBtn").textContent = "Ⅱ 一時停止";
  timer = setInterval(advance, Number($("speed").value) * 1000);
  render();
});
$("stopBtn").addEventListener("click", stopAuto);
$("resetBtn").addEventListener("click", () => { stopAuto(); current = 0; render(); });
$("speed").addEventListener("input", () => {
  $("speedValue").textContent = `${$("speed").value}秒`;
  if (timer) { stopAuto(); $("playBtn").click(); }
});
$("language").addEventListener("change", e => { language = e.target.value; render(); });
$("routeSelect").addEventListener("change", e => { $("routeName").textContent = e.target.value; });
$("destinationInput").addEventListener("input", render);

function editorText(data) {
  return data.map(s => [s.name,s.kana,s.en,s.code].join(",")).join("\n");
}
$("stationEditor").value = editorText(stations);
$("applyStations").addEventListener("click", () => {
  const rows = $("stationEditor").value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const parsed = rows.map(line => {
    const [name,kana,en,code] = line.split(",").map(x => x.trim());
    return {name,kana,en,code};
  });
  if (parsed.length < 2 || parsed.some(s => !s.name || !s.kana || !s.en || !s.code)) {
    alert("各行を「駅名,よみ,英語,駅番号」の形式で入力してください。駅は2駅以上必要です。");
    return;
  }
  stopAuto(); stations = parsed; current = 0; render();
  alert("駅データを反映しました。");
});
render();
