(() => {
  "use strict";
  const metrics = [
    ["goles_marcados", "Óliver Atom", "Goles marcados", "Goles", false, false],
    ["goles_recibidos", "Benji Price", "Menos goles recibidos", "Goles", false, true],
    ["pases", "Tom Baker", "Pases completados", "Pases", false, false],
    ["goles_especiales", "Mark Lenders", "Goles de tiro especial", "Goles", false, false],
    ["especiales_detenidos", "Ed Warner", "Tiros especiales detenidos", "Paradas", false, false],
    ["robos", "Bruce Harper", "Robos de posesión", "Robos", false, false],
    ["menos_tarjetas", "Julian Ross", "Menos puntos de tarjetas", "Puntos", true, true],
    ["mas_tarjetas", "Ralph Peterson", "Más puntos de tarjetas", "Puntos", true, false],
  ];
  const generations = new WeakMap();
  const cached = new Map();
  const average = new Intl.NumberFormat("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2});
  const el = (tag, cls, text) => {
    const e=document.createElement(tag); if(cls)e.className=cls; if(text!=null)e.textContent=String(text);return e;
  };
  function message(host,text) {
    const node=el("div","history-empty statistics-empty",text);node.setAttribute("role","status");host.replaceChildren(node);
  }
  async function load(season) {
    if(cached.has(season))return cached.get(season);
    const response=await fetch(`estadisticas/temporada-${season}.json`,{cache:"no-cache"});
    if(response.status===404)return null;
    if(!response.ok)throw Error("HTTP "+response.status);
    const d=await response.json();
    if(d.schemaVersion!==1||Number(d.temporada)!==season||!d.competiciones)throw Error("Formato de estadísticas no válido");
    // Históricos pueden cachearse; temporada en curso se recarga al entrar.
    if(season!==Number(window.CampeonesTemporadas?.currentSeason()||2))cached.set(season,d);
    return d;
  }
  function card(metric, rows) {
    const [key,trophy,title,totalLabel,discipline,lowest]=metric;
    const panel=el("section","statistics-card");
    const header=el("div","statistics-card-header");
    header.append(el("h3","statistics-metric-title",title),el("p","statistics-trophy",`Trofeo ${trophy}`));
    const ranking=el("p","statistics-order",discipline?(lowest?"Menor total de puntos":"Mayor total de puntos"):(lowest?"Menor promedio por partido":"Mayor promedio por partido"));
    header.append(ranking);panel.append(header);
    if(!Array.isArray(rows)||!rows.length) {
      panel.append(el("p","statistics-no-ranking","Aún no hay datos verificados."));return panel;
    }
    const wrap=el("div","statistics-table-wrap");wrap.tabIndex=0;
    wrap.setAttribute("role","region");wrap.setAttribute("aria-label",title);
    const table=el("table",`statistics-table${discipline?" discipline-table":""}`);
    const head=el("thead"), hr=el("tr");
    const labels=discipline?["#","Equipo","PJ","TA","TR","Pts","Prom."]:["#","Equipo","PJ",totalLabel,"Prom."];
    for(const label of labels){const th=el("th",null,label);th.scope="col";hr.append(th);}
    head.append(hr);table.append(head);
    const body=el("tbody");
    for(const row of rows.slice(0,10)) {
      if(typeof row.nombre!=="string"||!Number.isInteger(row.puesto)||!Number.isInteger(row.partidos)||row.partidos<1||!Number.isFinite(row.total)||!Number.isFinite(row.promedio))continue;
      const tr=el("tr",row.puesto===1?"statistics-leader":"");
      tr.append(el("td","statistics-rank",row.puesto),el("td","statistics-team",row.nombre),el("td",null,row.partidos));
      if(discipline)tr.append(el("td",null,Number.isFinite(row.amarillas)?row.amarillas:"—"),el("td",null,Number.isFinite(row.rojas)?row.rojas:"—"));
      tr.append(el("td",discipline?"statistics-value":"",row.total),el("td",discipline?"":"statistics-value",average.format(row.promedio)));
      body.append(tr);
    }
    table.append(body);wrap.append(table);panel.append(wrap);return panel;
  }
  function renderScope(host, scope, goals) {
    const summary=el("p","statistics-summary",`${scope.partidos} partidos · ${scope.equipos} equipos`);
    const note=el("p","statistics-method",`Goles ${goals==="oficiales"?"del marcador oficial":"registrados"} · TA = amarillas (1 punto), TR = rojas (2 puntos). Prom. = promedio por partido.`);
    const grid=el("div","statistics-grid");
    for(const metric of metrics)grid.append(card(metric,scope.rankings?.[metric[0]]));
    host.replaceChildren(summary,note,grid);
  }
  async function render(host,season,competition) {
    if(!host)return;
    const number=Number(season);
    if(!Number.isInteger(number)||number<1){message(host,"Temporada no disponible.");return;}
    const generation=(generations.get(host)||0)+1;generations.set(host,generation);
    message(host,"Cargando estadísticas…");
    try {
      const data=await load(number);
      if(generations.get(host)!==generation)return;
      const scopes=data?.competiciones?.[competition==="cup"?"cup":"league"];
      if(!scopes?.general) {
        const archived=number!==Number(window.CampeonesTemporadas?.currentSeason()||2);
        message(host,archived?"No hay estadísticas recopiladas de esta competición para la temporada seleccionada.":"Las estadísticas se mostrarán cuando estén disponibles.");
        return;
      }
      const content=el("div","statistics-scope-content");
      const keys=Object.keys(scopes).filter(k=>k!=="general"&&/^\d+$/.test(k)).sort((a,b)=>Number(a)-Number(b));
      const bar=el("div","statistics-filter");
      if(keys.length) {
        const label=el("label",null,"División");
        const select=el("select","statistics-select");
        const opt=el("option",null,"Todas las divisiones");opt.value="general";select.append(opt);
        for(const k of keys){const o=el("option",null,`${k}ª División`);o.value=k;select.append(o);}
        label.append(select);bar.append(label);
        select.addEventListener("change",()=>renderScope(content,scopes[select.value]||scopes.general,data.goles));
      }
      host.replaceChildren(bar,content);
      renderScope(content,scopes.general,data.goles);
    } catch (error) {
      if(generations.get(host)===generation)message(host,"No se pudieron cargar las estadísticas. Vuelve a abrir la sección.");
    }
  }
  window.CampeonesEstadisticas={render};
})();
