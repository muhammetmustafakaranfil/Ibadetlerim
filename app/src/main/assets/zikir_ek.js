const L44 = [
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
  "HUCURAT SURESİ 12 AYET",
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
if (!state.v4) {
  const o = {};
  (state.zikirler || []).forEach(z => { o[z.name.replace(/Â/g,'A').replace(/Î/g,'I').replace(/Û/g,'U')] = z.count; });
  state.zikirler = L44.map((n, i) => ({ id: 300 + i, name: n, count: o[n] || 0, target: 3780000 }));
  state.v4 = true;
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
const oRZ = renderZikirlerim;
renderZikirlerim = () => oRZ().replace(/onclick="deleteZikir\((\d+)\)">SİL<\/button>/g, 'onclick="editZikir($1)">DÜZENLE</button><button class="btn-outline" style="color:#DC2626;border-color:#DC2626;margin-left:4px;" onclick="deleteZikir($1)">SİL</button>');
renderBody();
