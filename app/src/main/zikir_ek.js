(function() {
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

  if (!state.v10) {
    const eskiSayilar = {};
    (state.zikirler || []).forEach(z => { eskiSayilar[z.name] = z.count; });
    state.zikirler = L43.map((ad, idx) => ({ id: 600 + idx, name: ad, count: eskiSayilar[ad] || 0, target: 3780000 }));
    state.zikirArchive = (state.zikirArchive || []).filter(a => !a.name.includes("HUCURAT"));
    state.v10 = true;
    save();
  }

  const GORSELLER = {
    "BESMELE": "file:///android_asset/ayetler/besmele.png",
    "İHLAS SURESİ": "file:///android_asset/ayetler/ihlas.png",
    "FATİHA SURESİ": "file:///android_asset/ayetler/fatiha.png",
    "FELAK SURESİ": "file:///android_asset/ayetler/felak.png",
    "NAS SURESİ": "file:///android_asset/ayetler/nas.png",
    "ZUMER SURESİ 53 AYET": "file:///android_asset/ayetler/zumer53.png",
    "BAKARA SURESİ 37 AYET": "file:///android_asset/ayetler/bakara37.png",
    "NİSA SURESİ 106 AYET": "file:///android_asset/ayetler/nisa106.png",
    "BAKARA SURESİ 160 AYET": "file:///android_asset/ayetler/bakara160.png",
    "FURKAN SURESİ 70 AYET": "file:///android_asset/ayetler/furkan70.png",
    "MAİDE SURESİ 39 AYET": "file:///android_asset/ayetler/maide39.png",
    "NİSA SURESİ 99 AYET": "file:///android_asset/ayetler/nisa99.png",
    "BAKARA SURESİ 225 AYET": "file:///android_asset/ayetler/bakara225.png"
  };

  window.editZikir = function(id) {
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

  window.restoreZikir = function(idx) {
    const item = state.zikirArchive[idx];
    if (!item) return;
    state.zikirler.unshift({ id: Date.now(), name: item.name, count: item.count || 0, target: item.target || 3780000 });
    state.zikirArchive.splice(idx, 1);
    save();
    renderBody();
  };

  window.openZikirModal = function(id) {
    const z = state.zikirler.find(x => x.id === id);
    if (!z) return;
    const img = GORSELLER[z.name] || "";
    const bes = GORSELLER["BESMELE"] || "";
    let m = document.getElementById("zikirModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "zikirModal";
      m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:9999;display:flex;align-items:center;justify-content:center;padding:12px;";
      document.body.appendChild(m);
    }
    m.style.display = "flex";
    m.innerHTML = `<div style="background:#FDFBF0;color:#111;border-radius:14px;max-width:520px;width:100%;max-height:90vh;overflow-y:auto;padding:16px;text-align:center;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="color:#064E3B;font-size:14px;">${z.name}</strong>
        <button onclick="document.getElementById('zikirModal').style.display='none'" style="background:#DC2626;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:700;">KAPAT ✕</button>
      </div>
      ${(!z.name.includes("SURESİ") && img && bes) ? `<img src="${bes}" style="width:100%;max-height:75px;object-fit:contain;margin-bottom:6px;">` : ""}
      ${img ? `<img src="${img}" style="width:100%;border-radius:8px;"><div style="margin-top:10px;font-weight:800;color:#064E3B;font-size:15px;">ALLAH DOĞRU SÖYLEDİ...</div>` : `<div style="padding:20px;font-size:18px;font-weight:700;color:#064E3B;">${z.name}</div>`}
      <div style="font-size:28px;font-weight:800;color:#064E3B;margin:12px 0;" id="modalCount">${z.count.toLocaleString('tr-TR')}</div>
      <div style="display:flex;gap:8px;">
        <button onclick="changeZikir(${z.id},zikirStep);document.getElementById('modalCount').innerText=state.zikirler.find(x=>x.id===${z.id}).count.toLocaleString('tr-TR');" style="flex:2;background:#064E3B;color:#fff;border:none;padding:12px;border-radius:8px;font-weight:700;">+${zikirStep} ARTIR</button>
        <button onclick="toggleVoice(${z.id})" style="flex:1;background:#047857;color:#fff;border:none;padding:12px;border-radius:8px;font-weight:700;">🎙️ SESLİ</button>
      </div>
    </div>`;
  };

  window.renderZikirlerim = function() {
    const steps = new Array(1, 10, 100, 1000);
    let stepBtns = steps.map(s => `<button class="${zikirStep===s?'btn':'btn-outline'}" onclick="zikirStep=${s};renderBody()">Adım: ${s}</button>`).join('');
    let list = state.zikirler.map(z => `<div class="card">
      <div class="row" style="justify-content:space-between;align-items:flex-start;">
        <strong style="font-size:15px;flex:1;cursor:pointer;" onclick="openZikirModal(${z.id})">${z.name}</strong>
        <div style="display:flex;gap:4px;flex-shrink:0;">
          <button class="btn" style="padding:5px 9px;font-size:12px;" onclick="openZikirModal(${z.id})">OKU</button>
          <button class="btn-outline" style="padding:5px 9px;font-size:12px;" onclick="editZikir(${z.id})">DÜZENLE</button>
          <button class="btn-outline" style="padding:5px 9px;font-size:12px;color:#DC2626;border-color:#DC2626;" onclick="deleteZikir(${z.id})">SİL</button>
        </div>
      </div>
      <div style="font-size:26px;font-weight:800;color:var(--primary);margin:8px 0;">${z.count.toLocaleString('tr-TR')} <span style="font-size:13px;color:#6B7280;">/ ${z.target.toLocaleString('tr-TR')}</span></div>
      <div class="row">
        <button class="btn" style="flex:2;" onclick="changeZikir(${z.id}, zikirStep)">+${zikirStep} ARTIR</button>
        <button class="btn-outline" style="flex:1;" onclick="changeZikir(${z.id}, -zikirStep)">-${zikirStep}</button>
        <button class="${activeVoiceZikirId===z.id?'btn btn-danger':'btn-outline'}" onclick="toggleVoice(${z.id})">${activeVoiceZikirId===z.id?'🎙️ DİNLİYOR':'🎙️ SESLİ'}</button>
      </div>
    </div>`).join('');
    let archive = state.zikirArchive.map((a, idx) => `<div style="font-size:12px;padding:6px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
      <span><b>${a.name}</b> • ${a.count.toLocaleString('tr-TR')} • ${a.status} (${a.date})</span>
      <button class="btn" style="padding:4px 8px;font-size:11px;" onclick="restoreZikir(${idx})">GERİ EKLE</button>
    </div>`).join('');
    return `<div class="card"><b>ARTIRMA / EKSİLTME ADIMI (1'DEN BAŞLAR):</b><div class="row" style="margin-top:6px;">${stepBtns}</div><div class="row" style="margin-top:10px;"><input id="newZikirName" placeholder="Yeni zikir adı"><input id="newZikirTarget" type="number" value="3780000" min="3780000"></div><button class="btn" style="width:100%;" onclick="const n=document.getElementById('newZikirName').value.trim();const t=Math.max(3780000,parseInt(document.getElementById('newZikirTarget').value)||3780000);if(n){state.zikirler.push({id:Date.now(),name:n.toUpperCase(),count:0,target:t});save();renderBody();}">+ YENİ ZİKİR EKLE (EN AZ 3.780.000)</button></div>${list}<div class="card"><h4>TAMAMLANANLAR VE SİLİNENLER GENEL ARŞİVİ</h4>${archive || '<p style="font-size:12px;color:#6B7280;">Henüz tamamlanan veya silinen zikir yok.</p>'}</div>`;
  };

  renderBody();
})();
