const initialStations = [
  {name:"姫路", kana:"ひめじ", en:"Himeji", code:"A85", transfer:""},
  {name:"加古川", kana:"かこがわ", en:"Kakogawa", code:"A79", transfer:""},
  {name:"西明石", kana:"にしあかし", en:"Nishi-Akashi", code:"A74", transfer:""},
  {name:"明石", kana:"あかし", en:"Akashi", code:"A73", transfer:""},
  {name:"神戸", kana:"こうべ", en:"Kobe", code:"A63", transfer:""},
  {name:"三ノ宮", kana:"さんのみや", en:"Sannomiya", code:"A61", transfer:""},
  {name:"芦屋", kana:"あしや", en:"Ashiya", code:"A54", transfer:""},
  {name:"尼崎", kana:"あまがさき", en:"Amagasaki", code:"A49", transfer:""},
  {name:"大阪", kana:"おおさか", en:"Osaka", code:"A47", transfer:""}
];
const states = ["停車中","発車","走行中","到着"];
let stations = [...initialStations], current = 0, stateIndex = 0, language = "ja", timer = null, dwellTimer = null;
const $ = id => document.getElementById(id);
const textOf = s => language === "en" ? s.en : language === "kana" ? s.kana : s.name;
function stopAuto() { if(timer) clearInterval(timer); timer=null; $("autoButton").textContent="▶ 自動進行"; render(); }
function render() {
  const here=stations[current], next=stations[Math.min(current+1,stations.length-1)];
  const destination=$("destinationInput").value.trim() || "大阪";
  $("lineSymbol").textContent=$("lineInput").value || "A";
  $("serviceName").textContent=$("serviceSelect").value;
  $("destination").textContent=destination+" ゆき";
  $("carNumber").textContent=$("carSelect").value;
  $("currentCode").textContent=here.code;
  $("currentLarge").textContent=textOf(here);
  $("nowLabel").textContent=language==="en"?"NOW":language==="kana"?"ただいま":"ただいま";
  $("currentStation").textContent=textOf(here);
  $("nextStation").textContent=current===stations.length-1?"終着":textOf(next);
  $("progress").textContent=`${current+1} / ${stations.length}`;
  $("statePill").textContent=current===stations.length-1?"終着駅":states[stateIndex];
  $("previousStation").disabled=current===0;
  $("nextStationButton").disabled=current===stations.length-1;
  // Screenshot reference places the travel destination on the left and the current station on the right.
  const ordered=[...stations].reverse();
  $("routeMap").innerHTML=ordered.map(s=>{
    const originalIndex=stations.findIndex(x=>x.code===s.code && x.name===s.name);
    return `<div class="route-station ${originalIndex===current?"current":""}">
      <div class="station-name">${textOf(s)}</div>
      <div class="station-number">${s.code}</div>
      <div class="track"><span class="station-dot"></span></div>
    </div>`;
  }).join("");
  const transfer=here.transfer;
  $("transferArea").innerHTML=transfer ? `<div class="transfer-item"><b class="transfer-code">${here.code}</b><span>${transfer}</span></div>` : "";
  document.documentElement.style.setProperty("--route",$("colorInput").value);
}
function nextStation(){ if(current<stations.length-1){current++;stateIndex=0;} if(current===stations.length-1)stopAuto(); render(); }
function previousStation(){ if(current>0){current--;stateIndex=0;} render(); }
$("nextStationButton").addEventListener("click",()=>{stopAuto();nextStation();});
$("previousStation").addEventListener("click",()=>{stopAuto();previousStation();});
$("nextState").addEventListener("click",()=>{stateIndex=(stateIndex+1)%states.length;render();});
$("previousState").addEventListener("click",()=>{stateIndex=(stateIndex+states.length-1)%states.length;render();});
$("autoButton").addEventListener("click",()=>{
  if(timer){stopAuto();return;}
  $("autoButton").textContent="Ⅱ 一時停止";
  timer=setInterval(()=>{stateIndex++;if(stateIndex>=states.length){stateIndex=0;nextStation();}else render();},Number($("interval").value)*1000);
  render();
});
$("stopButton").addEventListener("click",stopAuto);
$("resetButton").addEventListener("click",()=>{stopAuto();current=0;stateIndex=0;render();});
$("interval").addEventListener("input",()=>{$("intervalValue").textContent=Number($("interval").value).toFixed(1);});
["serviceSelect","destinationInput","carSelect","lineInput","colorInput"].forEach(id=>$(id).addEventListener("input",render));
$("language").addEventListener("change",e=>{language=e.target.value;render();});
$("stationEditor").value=initialStations.map(s=>[s.name,s.kana,s.en,s.code,s.transfer].join(",")).join("\n");
$("applyStations").addEventListener("click",()=>{
  const parsed=$("stationEditor").value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(line=>{
    const [name,kana,en,code,transfer=""] = line.split(",").map(x=>x.trim());
    return {name,kana,en,code,transfer};
  });
  if(parsed.length<2||parsed.some(s=>!s.name||!s.kana||!s.en||!s.code)){alert("各行を「駅名,よみ,英語,駅番号,乗換案内」の形式で入力してください。2駅以上必要です。");return;}
  stopAuto();stations=parsed;current=0;stateIndex=0;render();alert("駅データを反映しました。");
});
render();
