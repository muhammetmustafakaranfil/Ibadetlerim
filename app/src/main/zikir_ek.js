const L43 = [
  "RABBİM BANA MAĞFİRET ET TEVBELERİMİ KABUL ET SEN MAĞFİRET EDEN VE TEVBELERİ ÇOK KABUL EDEN MERHAMET SAHİBİSİN",
  "ESTAĞFİRULLAH",
  "ESTAĞFİRULLAH VE ETUBU İLEYHİ",
  "BİRİCİK RABBİM OLAN ALLAH'IM SANA LAYIKIYLA SONSUZ GÜZELLİKLE HAMDLAR OLSUN VE ŞÜKÜRLER OLSUN",
  "HU",
  "ALLAH",
  "ALLAHU EKBER",
  "ALLAHU KEBİR",
  "LE İLEHE İLLALLAH",
  "SUBHANALLAHİ VE BİHAMDİHİ SUBHANALLAHİL AZİM",
  "SUBHANE RABBİYEL AZİM",
  "SUBHANE RABBİYEL E'ALE",
  "SUBHANALLAH",
  "ELHAMDULİLLEH",
  "ELHAMDULİLLAH VE ŞUKRİLLEH",
  "LE İLEHE İLLALLAHU VAHDEHU LE ŞERİKE LEH LEHUL MULKU VE LEHUL HAMDU VE HUVE ALE KULLİ ŞEY İN QADİR",
  "LE İLEHE İLLALLAHU VAHDEHU LE ŞERİKE LEH LEHUL MULKU VE LEHUL HAMDU YUHYİ VE YUMİT VE HUVE HAYYUN LE YEMUT BİYEDİHİL HAYR VE HUVE ALE KULLİ ŞEY İN QADİR VE İLEYHİL MASIR",
  "LE HAVLE VELE QUVVETE İLLE BİLLEHİL ALİYYİL AZİM",
  "İHLAS SURESİ",
  "FATİHA SURESİ",
  "FELAK SURESİ",
  "NAS SURESİ",
  "ZUMER SURESİ 53 AYET",
  "BAKARA SURESİ 37 AYET",
  "NİSA SURESİ 106 AYET",
  "BAKARA SURESİ 160 AYET",
  "FURKAN SURESİ 70 AYET",
  "MAİDE SURESİ 39 AYET",
  "NİSA SURESİ 99 AYET",
  "BAKARA SURESİ 225 AYET",
  "ALLAHUMME SALLİ ALE MUHAMMED",
  "ALLAHUMME SALLİ ALE MUHAMMED VE ALE ELİ MUHAMMED",
  "ALLAHUMME SALLİ ALE SEYYİDİNE MUHAMMED VE ALE ELİ SEYYİDİNE MUHAMMED",
  "ALLAHUMME SALLİ ALE NEBİYYİNE",
  "ALLAHUMME SALLİ ALE HABİBİNE",
  "ALLAHUMME SALLİ ALE HABİBULLAH",
  "ESSALETU VESSELEMU ALEYKE YA RASULALLAH",
  "ALLAH'IM HAZRETİ ADEM ALEYHİS SELAM VE HAZRETİ MUHAMMED SALLALLAHU ALEYHİ VE SELLEM DAHİL ARALARINDA GELMİŞ TÜM PEYGAMBERLERE SELAM OLSUN RAHMET OLSUN",
  "ALLAH'IM CEBRAİL ALEYHİS SELAMA RAHMET VE SELAM OLSUN",
  "ALLAH'IM AZRAİL ALEYHİS SELAMA RAHMET VE SELAM OLSUN",
  "ALLAH'IM MİKAİL ALEYHİS SELAME RAHMET VE SELAM OLSUN",
  "ALLAH'IM İSRAFİL ALEYHİS SELAMA RAHMET VE SELAM OLSUN",
  "YA RABBİ RAZI OLDUĞUKLARINA RAHMET VE SELAM OLSUN"
];

if (!state.v5) {
  const o = {};
  (state.zikirler || []).forEach(z => { o[z.name] = z.count; });
  state.zikirler = L43.map((n, i) => ({ id: 400 + i, name: n, count: o[n] || 0, target: 3780000 }));
  state.zikirArchive = (state.zikirArchive || []).filter(a => !a.name.includes("HUCURAT"));
  state.v5 = true;
  save();
}

window.editZikir = (id) => {
  const z = state.zikirler.find(x => x.id === id);
  if (!z) return;
  const nn = prompt("Zikir adını düzenle:", z.name);
  if (nn && nn.trim()) z.name = nn.trim().toUpperCase();
  const nc = prompt("Mevcut sayıyı düzenle:", z.count);
  if (nc !== null && !isNaN(parseInt(nc))) z.count = Math.max(0, parseInt(nc));
  const nt = prompt("Hedef sayıyı düzenle (En az 3.780.000):", z.target);
  if (nt !== null && !isNaN(parseInt(nt))) z.target = Math.max(3780000, parseInt(nt));
  save();
  renderBody();
};

window.restoreZikir = (idx) => {
  const item = state.zikirArchive[idx];
  if (!item) return;
  state.zikirler.unshift({ id: Date.now(), name: item.name, count: item.count || 0, target: item.target || 3780000 });
  state.zikirArchive.splice(idx, 1);
  save();
  renderBody();
};

window.AYET_IMGS = window.AYET_IMGS || {};
window.openZikirModal = (id) => {
  const z = state.zikirler.find(x => x.id === id);
  if (!z) return;
  const imgData = window.AYET_IMGS[z.name] || "";
  const besmeleImg = window.AYET_IMGS["BESMELE"] || "";
  let m = document.getElementById("zikirModal");
  if (!m) {
    m = document.createElement("div");
    m.id = "zikirModal";
    m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:999;display:flex;align-items:center;justify-content:center;padding:12px;";
    document.body.appendChild(m);
  }
  m.style.display = "flex";
  m.innerHTML = `<div style="background:#FDFBF0;color:#111;border-radius:14px;max-width:520px;width:100%;max-height:90vh;overflow-y:auto;padding:16px;text-align:center;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <strong style="color:#064E3B;font-size:14px;">${z.name}</strong>
      <button onclick="document.getElementById('zikirModal').style.display='none'" style="background:#DC2626;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:700;">KAPAT ✕</button>
    </div>
    ${besmeleImg ? `<img src="${besmeleImg}" style="width:100%;max-height:75px;object-fit:contain;margin-bottom:6px;border-radius:6px;">` : ""}
    ${imgData ? `<img src="${imgData}" style="width:100%;border-radius:8px;border:1px solid #E5DEC9;">` : `<div style="padding:20px;font-size:18px;font-weight:700;color:#064E3B;">${z.name}</div>`}
    ${imgData ? `<div style="margin-top:10px;font-weight:800;color:#064E3B;font-size:15px;">Allah doğru söyledi...</div>` : ""}
    <div style="font-size:28px;font-weight:800;color:#064E3B;margin:12px 0;" id="modalCount">${z.count.toLocaleString('tr-TR')}</div>
    <div style="display:flex;gap:8px;">
      <button onclick="changeZikir(${z.id},zikirStep);document.getElementById('modalCount').innerText=state.zikirler.find(x=>x.id===${z.id}).count.toLocaleString('tr-TR');" style="flex:2;background:#064E3B;color:#fff;border:none;padding:12px;border-radius:8px;font-weight:700;">+${zikirStep} ARTIR</button>
      <button onclick="toggleVoice(${z.id})" style="flex:1;background:#047857;color:#fff;border:none;padding:12px;border-radius:8px;font-weight:700;">🎙️ SESLİ</button>
    </div>
  </div>`;
};

const oRZ = renderZikirlerim;
renderZikirlerim = () => {
  let h = oRZ();
  h = h.replace(/<strong style="font-size:15px;">(.*?)<\/strong>/g, '<strong style="font-size:15px;cursor:pointer;text-decoration:underline;" onclick="openZikirModal(state.zikirler.find(x=>x.name===this.innerText).id)">$1</strong>');
  h = h.replace(/onclick="deleteZikir\((\d+)\)">SİL<\/button>/g, 'onclick="openZikirModal($1)">OKU</button><button class="btn-outline" style="margin-left:4px;" onclick="editZikir($1)">DÜZENLE</button><button class="btn-outline" style="color:#DC2626;border-color:#DC2626;margin-left:4px;" onclick="deleteZikir($1)">SİL</button>');
  state.zikirArchive.forEach((a, idx) => {
    h = h.replace(`(${a.date})</div>`, `(${a.date}) <button class="btn" style="padding:3px 8px;font-size:11px;margin-left:6px;" onclick="restoreZikir(${idx})">GERİ EKLE</button></div>`);
  });
  return h;
};

renderHatimlerim = function() {
  if (subView && subView.year) {
    const y = subView.year;
    if (!state.hatim[y]) state.hatim[y] = {};
    let blocks = '';
    for (let hNo = 1; hNo <= 12; hNo++) {
      let grid = '';
      let doneInHatim = 0;
      for (let c = 1; c <= 30; c++) {
        const key = hNo + '_' + c;
        const isDone = state.hatim[y][key] || (hNo === 1 && state.hatim[y][c]);
        if (isDone) doneInHatim++;
        grid += `<div class="chk-box ${isDone ? 'done' : ''}" onclick="toggleHatim12(${y},${hNo},${c})">${isDone ? '✓ ' : ''}${c}. CÜZ</div>`;
      }
      blocks += `<div style="margin-top:14px;padding:10px;border:1.5px solid var(--border);border-radius:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="color:var(--primary);font-size:14px;">${y} • ${hNo}. HATİM</strong>
          <span class="badge">${doneInHatim} / 30 CÜZ</span>
        </div>
        <div class="grid-boxes">${grid}</div>
      </div>`;
    }
    return `<div class="card"><button class="btn-outline" onclick="subView=null;renderBody()">← YILLAR (1995 - 2035)</button><h3>${y} YILI HATİMLERİM (12 HATİM x 30 CÜZ)</h3>${blocks}</div>`;
  }
  let yearsHtml = '';
  for (let y = 1995; y <= 2035; y++) {
    const cnt = Object.keys(state.hatim[y] || {}).length;
    yearsHtml += `<div class="list-item" onclick="subView={year:${y}};renderBody()"><span>${y} HATİMLERİM (12 HATİM)</span><span class="badge">${cnt}/360 Cüz</span></div>`;
  }
  return `<div class="card">${yearsHtml}</div>`;
};

window.toggleHatim12 = (y, hNo, c) => {
  if (!state.hatim[y]) state.hatim[y] = {};
  const key = hNo + '_' + c;
  if (hNo === 1 && state.hatim[y][c]) delete state.hatim[y][c];
  if (state.hatim[y][key]) delete state.hatim[y][key];
  else state.hatim[y][key] = true;
  save();
  renderBody();
};

renderBody();
window.AYET_IMGS = {
  "BESMELE": "ayetler/besmele.png",
  "İHLAS SURESİ": "ayetler/ihlas.png",
  "FATİHA SURESİ": "ayetler/fatiha.png",
  "FELAK SURESİ": "ayetler/felak.png",
  "NAS SURESİ": "ayetler/nas.png",
  "ZUMER SURESİ 53 AYET": "ayetler/zumer53.png",
  "BAKARA SURESİ 37 AYET": "ayetler/bakara37.png",
  "NİSA SURESİ 106 AYET": "ayetler/nisa106.png",
  "BAKARA SURESİ 160 AYET": "ayetler/bakara160.png",
  "FURKAN SURESİ 70 AYET": "ayetler/furkan70.png",
  "MAİDE SURESİ 39 AYET": "ayetler/maide39.png",
  "NİSA SURESİ 99 AYET": "ayetler/nisa99.png",
  "BAKARA SURESİ 225 AYET": "ayetler/bakara225.png"
};
