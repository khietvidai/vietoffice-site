
const DB = window.VO_REAL_DB;
const VO_UP = DB.uploadsBase || "https://vietoffice.vn/uploads/";
const imgUrl = (p) => !p ? "" : (p.startsWith("http") ? p : VO_UP + p);
const fmtNum = (n) => Number(n || 0).toLocaleString("vi-VN");
const esc = (s) => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

const ICO_PIN = '<svg class="ico" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 21s7-5.686 7-11a7 7 0 1 0-14 0c0 5.314 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
const ICO_ARROW_UR = '<svg class="ico" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
const ICO_ARROW_R = '<svg class="ico" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ICO_CMP = '<svg class="ico" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/></svg><span>So sánh</span>';

const WARD_OLD_FALLBACK = {
  "van-phong-cho-thue-phuong-sai-gon.htm": "Toàn bộ P. Bến Nghé + một phần P. Đa Kao & P. Nguyễn Thái Bình cũ",
  "van-phong-cho-thue-phuong-ben-thanh.htm": "P. Bến Thành, P. Phạm Ngũ Lão, một phần P. Cầu Ông Lãnh & P. Nguyễn Thái Bình cũ",
  "van-phong-cho-thue-phuong-tan-dinh.htm": "Toàn bộ P. Tân Định + phần còn lại P. Đa Kao cũ dọc Hai Bà Trưng, Điện Biên Phủ",
  "van-phong-cho-thue-phuong-cau-ong-lanh.htm": "P. Nguyễn Cư Trinh, P. Cầu Kho, P. Cô Giang + phần còn lại P. Cầu Ông Lãnh cũ",
  "van-phong-cho-thue-phuong-xuan-hoa.htm": "P. Võ Thị Sáu (P.6, P.7, P.8 cũ) + một phần P.4 dọc trục Nguyễn Thị Minh Khai, Pasteur",
  "van-phong-cho-thue-phuong-nhieu-loc.htm": "P.9, P.11, P.12, P.14 cũ dọc trục Cách Mạng Tháng Tám & bờ kè Nhiêu Lộc",
  "van-phong-cho-thue-phuong-ban-co.htm": "P.1, P.2, P.3, P.5 + một phần P.4 cũ dọc Điện Biên Phủ, Cao Thắng",
  "van-phong-cho-thue-phuong-gia-dinh.htm": "P.1, P.2, P.7, P.17 cũ cửa ngõ Phan Đăng Lưu – Đinh Tiên Hoàng – Điện Biên Phủ",
  "van-phong-cho-thue-phuong-thanh-my-tay.htm": "Cụm P.19, P.22, P.25 cũ dọc Nguyễn Hữu Cảnh, Điện Biên Phủ, Ung Văn Khiêm",
  "van-phong-cho-thue-phuong-binh-thanh.htm": "Cụm trung tâm Bình Thạnh cũ dọc Bạch Đằng, Xô Viết Nghệ Tĩnh",
  "van-phong-cho-thue-phuong-duc-nhuan.htm": "P.4, P.5, P.9 cũ dọc trục Nguyễn Kiệm – Hoàng Văn Thụ – Nguyễn Văn Trỗi",
  "van-phong-cho-thue-phuong-phu-nhuan.htm": "Cụm lõi hành chính Phú Nhuận dọc Phan Xích Long, Huỳnh Văn Bánh, Nguyễn Văn Trỗi",
  "van-phong-cho-thue-phuong-cau-kieu.htm": "Khu vực giáp Quận 1 – Quận 3 dọc Phan Đình Phùng, Hai Bà Trưng nối dài",
  "van-phong-cho-thue-phuong-an-khanh.htm": "Khu ĐTM Thủ Thiêm, An Lợi Đông, Thảo Điền, An Khánh, một phần An Phú",
  "van-phong-cho-thue-phuong-binh-trung.htm": "Bình Trưng Đông, Bình Trưng Tây, phần còn lại An Phú dọc Mai Chí Thọ",
  "van-phong-cho-thue-phuong-tan-hung.htm": "Khu vực Nguyễn Hữu Thọ, Lê Văn Lương, Him Lam – Phú Mỹ Hưng phía Bắc",
  "van-phong-cho-thue-phuong-tan-my.htm": "Lõi đô thị Phú Mỹ Hưng dọc Nguyễn Văn Linh, Nguyễn Lương Bằng",
  "van-phong-cho-thue-phuong-tan-son-hoa.htm": "Trục Cộng Hòa, Hoàng Văn Thụ, Phổ Quang cửa ngõ sân bay Tân Sơn Nhất",
  "van-phong-cho-thue-phuong-tan-son-nhat.htm": "Trục Trường Sơn, Bạch Đằng, Hồng Hà liền kề nhà ga Tân Sơn Nhất",
  "van-phong-cho-thue-phuong-vuon-lai.htm": "Trục Ba Tháng Hai, Sư Vạn Hạnh, Lý Thái Tổ trung tâm Quận 10",
  "van-phong-cho-thue-phuong-hoa-hung.htm": "Trục Tô Hiến Thành, Cách Mạng Tháng Tám, Thành Thái Quận 10",
  "van-phong-cho-thue-phuong-khanh-hoi.htm": "Trục Bến Vân Đồn, Hoàng Diệu ven sông Sài Gòn liền kề Quận 1"
};

const BLDG_BY_ID = new Map();
const BLDG_BY_SLUG = new Map();
DB.buildings.forEach(b => {
  BLDG_BY_ID.set(b.id, b);
  BLDG_BY_SLUG.set(b.slug.toLowerCase(), b);
});
const DIST_BY_SLUG = new Map(DB.districts.map(d => [d.slug.toLowerCase(), d]));
const DIST_BY_NAME = new Map(DB.districts.map(d => [d.name, d]));
const SEG_BY_SLUG = new Map(DB.segments.map(s => [s.slug.toLowerCase(), s]));
const WARD_BY_SLUG = new Map(DB.wards.map(w => [w.slug.toLowerCase(), w]));
const ART_BY_SLUG = new Map(DB.articles.map(a => [a.slug.toLowerCase(), a]));

function lxXemDs() {
  const g = document.getElementById("active-listing-grid");
  const sec = g && g.closest("section");
  if (sec) sec.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

function bDist(b) {
  if (DIST_BY_NAME.has(b.dist)) return b.dist;
  const w = WARD_BY_SLUG.get(String(b.wardSlug || "").toLowerCase());
  return (w && w.dist) || b.dist;
}

const STREET_MIN = 10;
const STREET_ALIAS = { "cach mang thang 8": "cach mang thang tam" };
function streetKey(s) {
  const k = normalizeVi(String(s || "").normalize("NFC")).replace(/^(duong|d\.)\s+/, "").replace(/\s+/g, " ");
  return STREET_ALIAS[k] || k;
}
function phoBien(arr) {
  const c = new Map();
  arr.forEach(x => c.set(x, (c.get(x) || 0) + 1));
  return [...c].sort((a, b) => b[1] - a[1])[0][0];
}
function trungVi(nums) {
  const a = nums.slice().sort((x, y) => x - y);
  return a.length ? a[Math.floor((a.length - 1) / 2)] : 0;
}
const STREETS = (() => {
  const g = new Map();
  DB.buildings.forEach(b => {
    const k = streetKey(b.street);
    if (!k) return;
    if (!g.has(k)) g.set(k, []);
    g.get(k).push(b);
  });
  return [...g].filter(([, bs]) => bs.length >= STREET_MIN).map(([k, bs]) => {
    const name = phoBien(bs.map(b => String(b.street).normalize("NFC").trim()));
    const priced = bs.filter(b => !b.isMonth && b.priceNum > 0).map(b => b.priceNum);
    const pql = bs.filter(b => b.pqlNum > 0).map(b => b.pqlNum);
    const wardSlugs = [...new Set(bs.map(b => String(b.wardSlug || "").toLowerCase()).filter(sl => WARD_BY_SLUG.has(sl)))];
    const dists = [...new Set(bs.map(bDist).filter(dn => DIST_BY_NAME.has(dn)))];
    const grades = ["Hạng A", "Hạng B", "Hạng C"].map(gr => bs.filter(b => b.grade === gr).length);
    return {
      key: k, name, slug: `van-phong-cho-thue-duong-${k.replace(/[^a-z0-9]+/g, "-")}.htm`, bIds: bs.map(b => b.id), count: bs.length,
      priceMin: priced.length ? Math.min(...priced) : 0, priceMax: priced.length ? Math.max(...priced) : 0, priceMed: trungVi(priced),
      pqlMin: pql.length ? Math.min(...pql) : 0, pqlMax: pql.length ? Math.max(...pql) : 0,
      wardSlugs, dists, grades
    };
  }).sort((a, b) => b.count - a.count);
})();
const STREET_BY_SLUG = new Map(STREETS.map(st => [st.slug, st]));
const STREET_BY_KEY = new Map(STREETS.map(st => [st.key, st]));
function getStreetBuildings(st) { return (st ? st.bIds : []).map(id => BLDG_BY_ID.get(id)).filter(Boolean); }
function streetOf(b) { return STREET_BY_KEY.get(streetKey(b && b.street)) || null; }

const BLDGS_BY_DIST = new Map();
DB.districts.forEach(d => BLDGS_BY_DIST.set(d.name, []));
DB.buildings.forEach(b => {
  if (!BLDGS_BY_DIST.has(b.dist)) BLDGS_BY_DIST.set(b.dist, []);
  BLDGS_BY_DIST.get(b.dist).push(b);
});

const BUDGET_BY_TYPE = { home: 85, district: 78, segment: 78, ward: 74, street: 74, pdp: 68, article: 78, journal: 78, service: 78 };

let currentRoute = { type: "home", slug: "", tplKey: "home" };
let currentLang = "vi";
let xrayActive = false;
let t1Expanded = false;
let compareIds = [];
try {
  const saved = JSON.parse(localStorage.getItem("vo_real_compare_v1") || "[]");
  if (Array.isArray(saved)) compareIds = saved.filter(id => BLDG_BY_ID.has(id)).slice(0, 4);
} catch (e) {}

let listState = { price: "ALL", grade: "ALL", dist: "ALL", dir: "ALL", street: "ALL", q: "", sort: "default", page: 1, pageSize: 12 };
let activePdpBldg = null;
let homeSearchActive = null;

function normalizeVi(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
}

function getWardOldInfo(w) {
  return w.oldInfo || WARD_OLD_FALLBACK[w.slug] || `Địa giới hành chính mới tại ${w.dist} theo Nghị quyết 1685/NQ-UBTVQH15.`;
}

const segCount = (slug, fb) => { const x = SEG_BY_SLUG.get(slug); return (x && x.count) || fb; };

function getSegmentBuildings(seg) {
  if (seg && Array.isArray(seg.cmsIds)) return seg.cmsIds.map(id => BLDG_BY_ID.get(id)).filter(Boolean);
  if (seg.kind === "all") return DB.buildings;
  if (seg.kind === "grade") return DB.buildings.filter(b => b.grade === seg.val || b.segs.includes(seg.val));
  return DB.buildings.filter(b => b.segs.includes(seg.val) || b.grade === seg.val);
}

function getDistrictBuildings(d) {
  if (!d) return [];
  if (Array.isArray(d.cmsIds)) return d.cmsIds.map(id => BLDG_BY_ID.get(id)).filter(Boolean);
  return BLDGS_BY_DIST.get(d.name) || [];
}

function getWardBuildings(w) {
  return (w.bIds || []).map(id => BLDG_BY_ID.get(id)).filter(Boolean);
}

function districtCover(d, big) {
  const pool = (BLDGS_BY_DIST.get(d.name) || []).filter(b => b.status !== "Ngừng giao dịch");
  const rank = b => (b.grade === "Hạng A" ? 3 : b.grade === "Hạng B" ? 2 : 1) * 1000 + (b.priceNum || 0);
  const best = pool.filter(b => (b.imgs || []).some(p => p.includes("_nho/1200/"))).sort((x, y) => rank(y) - rank(x))[0];
  if (!best) return imgUrl(d.img);
  return big ? imgUrl(best.imgs.find(p => p.includes("_nho/1200/"))) : imgUrl(best.thumb);
}

const thumbUrl = (p) => (!p || p.startsWith("http") || p.startsWith("_nho/")) ? imgUrl(p) : imgUrl("_nho/480/" + p);

function clip(t, max = 240) {
  let x = String(t || "").replace(/\s+/g, " ").trim();
  if (!x) return x;
  if (x.length <= max) return x;
  x = x.slice(0, max);
  const cut = x.lastIndexOf(" ");
  return (cut > 40 ? x.slice(0, cut) : x).replace(/[,;:–—-]+$/, "") + "…";
}

function clipTitle(t, max = 60) {
  const x = String(t || "");
  if (x.length <= max) return x;
  const cut = x.slice(0, max + 1).lastIndexOf(" ");
  return x.slice(0, cut > 20 ? cut : max).replace(/[|·,–-]+\s*$/, "").trim();
}

function cardHtml(b, useLink = true) {
  const href = `https://vietoffice.vn/${b.slug}`;
  const titleInner = useLink
    ? `<a class="prop-stretched-link" href="${href}">${esc(b.name)}</a>`
    : `<button type="button" class="prop-title-btn prop-stretched-link" onclick="navigateSlug('${esc(b.slug)}')">${esc(b.name)}</button>`;
  const areaTxt = b.areaList && b.areaList.length ? `${b.areaList[0]} – ${b.areaList[b.areaList.length - 1]} m²` : esc(b.areas);
  const pqlTxt = b.pqlNum > 0 ? `+${b.pqlNum}$ PQL` : (b.isMonth ? "Trọn tòa / gói" : esc(b.pql));
  const priceDisplay = String(b.price || "Liên hệ").replace(/m2\b/g, "m²");
  return `
    <article class="prop-card" data-dist="${esc(bDist(b))}" data-bid="${b.id}">
      <div class="prop-media">
        <img src="${imgUrl(b.thumb)}" alt="${esc(b.name)}" width="420" height="315" loading="lazy">
        <span class="prop-badge">${esc(bDist(b))} · ${esc(b.grade)}</span>
        <button class="prop-cmp-btn" type="button" data-cmp-id="${b.id}" onclick="toggleCompare(${b.id})" aria-label="Thêm ${esc(b.name)} vào so sánh">${ICO_CMP}</button>
      </div>
      <div class="prop-body">
        <h3 class="prop-title">${titleInner}</h3>
        <div class="prop-addr">${ICO_PIN}<span>${esc(b.addr)}</span></div>
        <div class="prop-meta-sub"><span>Sàn: ${areaTxt}</span><span>${pqlTxt}</span></div>
        <div class="prop-foot">
          <span class="prop-dir">Hướng ${esc(b.dir)}</span>
          <span class="prop-price">${esc(priceDisplay)}</span>
        </div>
      </div>
    </article>`;
}


const LX_TO_AREAS = [200, 300, 500];
const LX_VND_RATE = 25500;
let lxToArea = 200;

function lxGonTen(n) { return String(n || "").replace(/^Tòa nhà /, ""); }
function lxGonDt(s) { return String(s || "").replace(/\s+,/g, ",").replace(/m2\b/g, "m²").replace(/(\d),(\d{3})/g, "$1.$2").replace(/\b(\d{4,})\b/g, n => fmtNum(Number(n))); }
function lxFmtVnd(usd) {
  const m = (usd * LX_VND_RATE) / 1e6;
  if (m >= 1000) return `${(m / 1000).toFixed(2).replace(".", ",")} tỷ`;
  return `${Math.round(m)} triệu`;
}
function lxCalcToa(b, area) {
  const rent = Math.round((b.priceNum || 0) * area);
  const pql = Math.round((b.pqlNum || 0) * area);
  const vat = Math.round((rent + pql) * 0.10);
  const total = rent + pql + vat;
  const effPerM2 = (((b.priceNum || 0) + (b.pqlNum || 0)) * 1.1).toFixed(1).replace(/\.0$/, "").replace(".", ",");
  const depM = parseInt(String(b.deposit || "3"), 10) || 3;
  const depUsd = total * depM;
  return { rent, pql, vat, total, effPerM2, depM, depUsd };
}
function lxShortAddr(addr) {
  return String(addr || "").replace(/,\s*TP\.?\s*Hồ Chí Minh.*$/i, "").replace(/Phường\s+/g, "P. ").trim();
}
function lxShortPark(s) {
  return String(s || "Theo tòa nhà").replace(/\/tháng/gi, "").replace(/\s+/g, " ").trim();
}

function lxChenhHtml(area) {
  const ds = lxHoSoDs();
  if (!ds.length) return "";
  const calc = ds.map(b => lxCalcToa(b, area));
  const minT = Math.min(...calc.map(c => c.total));
  const maxT = Math.max(...calc.map(c => c.total));
  const gapM = maxT - minT;
  const gapY = gapM * 12;
  const minDep = Math.min(...calc.map(c => c.depUsd));
  const maxDep = Math.max(...calc.map(c => c.depUsd));
  return `
    <div class="lx-chenh-o">
      <span class="lx-chenh-lbl">Chênh lệch mỗi tháng (${area} m²)</span>
      <strong class="lx-chenh-val">+${fmtNum(gapM)} USD</strong>
      <span class="lx-chenh-sub">≈ ${lxFmtVnd(gapM)} VNĐ / tháng giữa thấp nhất và cao nhất</span>
    </div>
    <div class="lx-chenh-o">
      <span class="lx-chenh-lbl">Chênh lệch cộng dồn 1 năm</span>
      <strong class="lx-chenh-val lx-chenh-cam">+${fmtNum(gapY)} USD</strong>
      <span class="lx-chenh-sub">≈ ${lxFmtVnd(gapY)} VNĐ / năm (chưa gồm điện lạnh ngoài giờ)</span>
    </div>
    <div class="lx-chenh-o">
      <span class="lx-chenh-lbl">Tiền đặt cọc cần sẵn lúc ký (3 tháng)</span>
      <strong class="lx-chenh-val">${fmtNum(minDep)} – ${fmtNum(maxDep)} USD</strong>
      <span class="lx-chenh-sub">≈ ${lxFmtVnd(minDep)} – ${lxFmtVnd(maxDep)} VNĐ tiền mặt giữ chỗ</span>
    </div>`;
}

function lxHoSo(area) {
  const ds = lxHoSoDs();
  const calcs = ds.map(b => lxCalcToa(b, area));
  const minT = Math.min(...calcs.map(c => c.total));
  const maxT = Math.max(...calcs.map(c => c.total)) || 1;
  return ds.map((b, i) => {
    const c = calcs[i];
    const diff = c.total - minT;
    const isBest = diff === 0;
    const rW = ((c.rent / maxT) * 100).toFixed(1);
    const pW = ((c.pql / maxT) * 100).toFixed(1);
    const vW = ((c.vat / maxT) * 100).toFixed(1);
    const acInc = /đã bao gồm/i.test(String(b.ac || ""));
    const quyMo = [b.floors ? `${b.floors} tầng` : "", b.basements ? `${b.basements} hầm` : "", lxGonDt(b.floorArea) ? `Sàn ${lxGonDt(b.floorArea)}` : ""].filter(Boolean).join(" · ");
    return `
    <article class="lx-hs-the${isBest ? " is-best" : ""}" data-lx-bid="${b.id}">
      <div class="lx-hs-media">
        <img src="${imgUrl(b.thumb)}" alt="${esc(b.name)}" width="420" height="236" loading="lazy" decoding="async">
        <span class="lx-hs-tag${isBest ? " is-best" : ""}">${isBest ? "Tiết kiệm nhất nhóm" : `+${fmtNum(diff)} USD / tháng`}</span>
        <span class="lx-hs-dist">${esc(bDist(b))}</span>
      </div>
      <div class="lx-hs-head">
        <h3 class="lx-hs-ten">${esc(lxGonTen(b.name))}</h3>
        <p class="lx-hs-addr">${esc(lxShortAddr(b.addr))}</p>
      </div>
      <div class="lx-hs-tong">
        <span class="lx-hs-tong-lbl">Tổng thực chi / tháng (PQL + VAT 10%)</span>
        <strong class="lx-hs-tong-val" data-lx-chi-phi="${b.id}">${fmtNum(c.total)} USD</strong>
        <span class="lx-hs-tong-sub">≈ ${lxFmtVnd(c.total)} VNĐ · ${c.effPerM2} USD/m² thực tế</span>
        <div class="lx-hs-bar" aria-hidden="true">
          <span class="lx-bar-rent" style="width:${rW}%"></span><span class="lx-bar-pql" style="width:${pW}%"></span><span class="lx-bar-vat" style="width:${vW}%"></span>
        </div>
      </div>
      <dl class="lx-hs-break">
        <div><dt>Giá chào thuê (net)</dt><dd><span>${b.priceNum} USD/m²</span><strong>${fmtNum(c.rent)} USD</strong></dd></div>
        <div><dt>Phí quản lý (PQL)</dt><dd><span>+${b.pqlNum} USD/m²</span><strong>+${fmtNum(c.pql)} USD</strong></dd></div>
        <div><dt>Thuế VAT (10%)</dt><dd><span>Trên thuê + PQL</span><strong>+${fmtNum(c.vat)} USD</strong></dd></div>
        <div class="lx-hs-dep"><dt>Đặt cọc lúc ký (${c.depM} tháng)</dt><dd><span>≈ ${lxFmtVnd(c.depUsd)} VNĐ</span><strong>${fmtNum(c.depUsd)} USD</strong></dd></div>
      </dl>
      <dl class="lx-hs-ops">
        <div><dt>Điện lạnh giờ HC</dt><dd class="${acInc ? "is-ok" : "is-warn"}">${acInc ? "Đã bao gồm" : "Chưa bao gồm"}</dd></div>
        <div><dt>Gửi xe máy · Ô tô</dt><dd>${esc(lxShortPark(b.moto))} · ${esc(lxShortPark(b.car))}</dd></div>
      </dl>
      <div class="lx-hs-spec">
        <p><span>Quy mô</span><strong>${esc(quyMo)}</strong></p>
        <p><span>Hướng · Chủ đầu tư</span><strong>${esc(b.dir)} · ${esc(b.investor)}</strong></p>
      </div>
      <div class="lx-hs-act">
        <button type="button" class="lx-hs-btn-pri" onclick="lxBaoGiaToa(${b.id})">Nhận báo giá tòa này</button>
        <button type="button" class="lx-hs-btn-cmp" data-cmp-id="${b.id}" onclick="toggleCompare(${b.id})">${ICO_CMP}</button>
      </div>
    </article>`;
  }).join("");
}

function lxBaoGiaToa(id) {
  const b = BLDG_BY_ID.get(id);
  const need = document.getElementById("cta-need-input");
  if (need && b) need.value = `${lxGonTen(b.name)} (${bDist(b)}), khoảng ${lxToArea} m²`;
  const box = document.getElementById("concierge-cta-box");
  if (box) box.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  setTimeout(() => { const inp = document.getElementById("cta-company-input"); if (inp) inp.focus(); }, 420);
  if (b) showToast(`Đã điền sẵn ${lxGonTen(b.name)} · ${lxToArea} m² vào biểu mẫu nhận báo giá.`);
}

function setLxArea(area, btn) {
  lxToArea = area;
  document.querySelectorAll("[data-lx-area]").forEach(x => x.setAttribute("aria-pressed", String(x === btn)));
  const cap = document.getElementById("lx-to-dien-tich");
  if (cap) cap.textContent = `${area} m²`;
  const bar = document.getElementById("lx-chenh-bar");
  if (bar) bar.innerHTML = lxChenhHtml(area);
  const grid = document.getElementById("lx-ho-so-grid");
  if (grid) grid.innerHTML = lxHoSo(area);
  syncCompareUI();
}

let lxXoayTimer = null, lxXoayIdx = 0, lxXoayDungTay = false;
const LX_XOAY_MS = 5200;

function lxDangChoThue(x) { return x && x.status === "Đang cho thuê"; }

function lxCoGiaTri(v) { const s = String(v || "").trim(); return s !== "" && !/cập nhật/i.test(s); }

function lxDuHoSo(x) {
  return lxDangChoThue(x) && x.grade === "Hạng A" && x.priceNum > 0 && x.pqlNum > 0
    && /^\d+$/.test(String(x.floors || "")) && (x.imgs || []).length && !/[|,]/.test(x.name)
    && ["investor", "basements", "floorArea", "dir", "deposit", "payment"].every(k => lxCoGiaTri(x[k]));
}

function lxHoSoDs() {
  const hero = new Set(lxXoayDs().map(b => b.id));
  const ten = new Set(), quan = new Set(), out = [];
  for (const b of DB.buildings.filter(lxDuHoSo).sort((a, c) => Number(c.floors) - Number(a.floors))) {
    const k = lxGonTen(b.name).toLowerCase();
    if (hero.has(b.id) || ten.has(k) || quan.has(b.dist)) continue;
    if (!LX_TO_AREAS.every(a => (b.areaList || []).includes(a))) continue;
    out.push(b); ten.add(k); quan.add(b.dist);
    if (out.length === 3) break;
  }
  return out.sort((a, c) => (a.priceNum + (a.pqlNum || 0)) - (c.priceNum + (c.pqlNum || 0)));
}

let lxXoayCache = null;
function lxXoayDs() {
  if (lxXoayCache) return lxXoayCache;
  const ten = new Set();
  lxXoayCache = DB.buildings
    .filter(x => lxDuHoSo(x) && (x.areaList || []).length)
    .sort((a, b) => Number(b.floors) - Number(a.floors))
    .filter(x => { const k = lxGonTen(x.name).toLowerCase(); if (ten.has(k)) return false; ten.add(k); return true; })
    .slice(0, 6);
  return lxXoayCache;
}

function lxXoayItem(b) {
  const dt = (b.areaList || []).length ? (b.areaList.length > 1 ? `${b.areaList[0]}–${b.areaList[b.areaList.length - 1]} m²` : `${b.areaList[0]} m²`) : "";
  return `
    <div class="lx-xoay-anh"><img src="${imgUrl((b.imgs || [b.thumb])[0])}" alt="${esc(b.name)}" width="320" height="180" decoding="async"></div>
    <p class="lx-xoay-ten">${esc(lxGonTen(b.name))}</p>
    <dl class="lx-xoay-dl">
      <div><dt>Chủ đầu tư</dt><dd>${esc(b.investor)}</dd></div>
      <div><dt>Quy mô</dt><dd>${[b.floors ? `${b.floors} tầng` : "", b.basements ? `${b.basements} hầm` : ""].filter(Boolean).join(" · ")} · ${esc(b.dist)}</dd></div>
      <div><dt>Đang chào thuê</dt><dd>${dt}</dd></div>
    </dl>`;
}

function lxXoayHien(i) {
  const ds = lxXoayDs();
  const than = document.getElementById("lx-xoay-than");
  if (!than || !ds.length) return;
  lxXoayIdx = (i + ds.length) % ds.length;
  than.classList.remove("is-vao");
  void than.offsetWidth;
  than.innerHTML = lxXoayItem(ds[lxXoayIdx]);
  than.classList.add("is-vao");
  const so = document.getElementById("lx-xoay-i");
  if (so) so.textContent = String(lxXoayIdx + 1).padStart(2, "0");
  const vach = document.getElementById("lx-xoay-vach");
  if (vach) { vach.classList.remove("is-chay"); void vach.offsetWidth; if (!lxXoayDangDung()) vach.classList.add("is-chay"); }
}

function lxXoayDangDung() {
  const the = document.getElementById("lx-ho-so-xoay");
  return lxXoayDungTay || !the || the.matches(":hover, :focus-within") || matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function lxXoayMo() {
  const b = lxXoayDs()[lxXoayIdx];
  if (b) navigateSlug(b.slug);
}

function lxXoayDung(btn) {
  lxXoayDungTay = !lxXoayDungTay;
  btn.setAttribute("aria-pressed", String(lxXoayDungTay));
  btn.textContent = lxXoayDungTay ? "Tiếp tục" : "Tạm dừng";
  const vach = document.getElementById("lx-xoay-vach");
  if (vach) vach.classList.toggle("is-chay", !lxXoayDungTay);
}

function lxHeroInit() {
  clearInterval(lxXoayTimer);
  if (!document.getElementById("lx-ho-so-xoay")) return;
  lxXoayHien(0);
  lxXoayTimer = setInterval(() => {
    if (!document.getElementById("lx-ho-so-xoay")) { clearInterval(lxXoayTimer); return; }
    if (lxXoayDangDung()) return;
    lxXoayHien(lxXoayIdx + 1);
  }, LX_XOAY_MS);
}

function clipCau(t, max = 220) {
  let x = clip(t, max);
  if (!x || /[.!?…]$/.test(x)) return x;
  const i = x.lastIndexOf(". ");
  return i > 60 ? x.slice(0, i + 1) : x.replace(/\s+\S*$/, "") + "…";
}

function renderHome() {
  const s = DB.stats;
  const top5 = DB.districts.slice(0, 5);
  const ext5 = DB.districts.slice(5, 10);
  const more = DB.districts.slice(10);
  const tier1Cols = [
    { dist: "Quận 1", slugs: ["van-phong-cho-thue-phuong-sai-gon.htm", "van-phong-cho-thue-phuong-ben-thanh.htm", "van-phong-cho-thue-phuong-tan-dinh.htm"] },
    { dist: "Quận 3", slugs: ["van-phong-cho-thue-phuong-xuan-hoa.htm", "van-phong-cho-thue-phuong-nhieu-loc.htm"] },
    { dist: "Bình Thạnh", slugs: ["van-phong-cho-thue-phuong-gia-dinh.htm", "van-phong-cho-thue-phuong-thanh-my-tay.htm"] },
    { dist: "Phú Nhuận", slugs: ["van-phong-cho-thue-phuong-duc-nhuan.htm"] },
    { dist: "Quận 2 · Thủ Thiêm", slugs: ["van-phong-cho-thue-phuong-an-khanh.htm", "van-phong-cho-thue-phuong-binh-trung.htm"] }
  ];
  const default4 = [
    BLDG_BY_SLUG.get("toa-nha-bitexco-financial-tower-sp59.htm"),
    BLDG_BY_SLUG.get("toa-nha-saigon-centre-tower-1-sp60.htm"),
    BLDG_BY_SLUG.get("the-hallmark-sp67.htm"),
    BLDG_BY_SLUG.get("toa-nha-m-plaza-saigon-sp2.htm")
  ].filter(Boolean);
  const top3Arts = DB.articles.slice(0, 3);
  const heroBg = imgUrl(DB.company.hero);
  const ngay = (DB.generatedAt || "").split("-").reverse().join("/");
  const segA = SEG_BY_SLUG.get("van-phong-hang-a.htm"), segB = SEG_BY_SLUG.get("van-phong-hang-b.htm"), segGiaRe = SEG_BY_SLUG.get("van-phong-gia-re.htm");
  const nhomPhanKhuc = [
    { ten: "Cần hình ảnh và quy mô", mo: "Trụ sở, đội lớn, tiếp khách quốc tế.", o: [
      { slug: "van-phong-hang-a.htm", title: "Văn Phòng Hạng A", stat: `${segCount("van-phong-hang-a.htm", s.gradeACount)} tòa · ${segA?.priceMin || 11}–${segA?.priceMax || 70} USD/m²`, desc: "Dành cho đội ngũ tiếp khách quốc tế ở lõi Quận 1, Quận 3 và Thủ Thiêm.", pr: "kpi-core" },
      { slug: "toa-nha-nguyen-can.htm", title: "Tòa Nhà Nguyên Căn", stat: `${segCount("toa-nha-nguyen-can.htm", s.nguyenCanCount)} tòa · Từ 2.600 USD/tháng`, desc: "Một tòa riêng cho trụ sở hoặc showroom, toàn quyền về nhận diện.", pr: "kpi-core" }
    ] },
    { ten: "Cần cân bằng chi phí", mo: "Hình ảnh chuyên nghiệp, ngân sách được kiểm soát.", o: [
      { slug: "van-phong-hang-b.htm", title: "Văn Phòng Hạng B", stat: `${segCount("van-phong-hang-b.htm", s.gradeBCount)} tòa · ${segB?.priceMin || 10}–${segB?.priceMax || 45} USD/m²`, desc: "Sàn rộng, vị trí trung tâm, chi phí hằng tháng vừa phải.", pr: "kpi-core" },
      { slug: "van-phong-hang-c.htm", title: "Văn Phòng Hạng C", stat: `${segCount("van-phong-hang-c.htm", s.gradeCCount)} tòa · Từ 7 USD/m²`, desc: "Diện tích 30–300 m² cho đội nhỏ cần giữ chi phí thấp.", pr: "" },
      { slug: "van-phong-gia-re.htm", title: "Văn Phòng Giá Rẻ", stat: `${segCount("van-phong-gia-re.htm", 80)} tòa · ${segGiaRe?.priceMin || 7}–${segGiaRe?.priceMax || 20} USD/m²`, desc: "Tối ưu ngân sách vận hành hằng tháng, đầy đủ tiện ích làm việc cơ bản.", pr: "kpi-core" }
    ] },
    { ten: "Cần vào làm ngay", mo: "Không thi công, không chờ bàn giao.", o: [
      { slug: "van-phong-tron-goi.htm", title: "Trọn Gói &amp; Co-Working", stat: `${segCount("van-phong-tron-goi.htm", s.tronGoiCount)} tòa · Vào làm trong ngày`, desc: "Nội thất và phòng họp có sẵn, đội ngũ dọn vào là làm việc.", pr: "kpi-core" },
      { slug: "dich-vu-van-phong-ao.htm", title: "Dịch Vụ Văn Phòng Ảo", stat: "Từ 490.000đ / tháng · Trụ sở Quận 1, 3", desc: "Địa chỉ đăng ký kinh doanh ở trung tâm, lễ tân, nhận thư và phòng họp theo giờ.", pr: "kpi-core" }
    ] }
  ];

  return `<div class="lx-home">
    <section class="hero" style="--lx-hero-img:url('${heroBg}')">
      <div class="wrap hero-inner">
        <div class="lx-hero-dong">
        <div class="hero-editorial">
          <div class="hero-eyebrow" id="hero-eyebrow">VietOffice · Cho thuê văn phòng TP.HCM</div>
          <h1 class="hero-h1" id="hero-h1">Văn phòng TP.HCM, chọn khi đã hiểu trọn từng tòa nhà.</h1>
          <p class="hero-lead" id="hero-lead">VietOffice giữ hồ sơ thật của ${fmtNum(s.totalBuildings)} tòa nhà, từ chủ đầu tư, mặt sàn, hướng tòa tới điều khoản và chi phí, để gửi quý khách năm lựa chọn đáng đến xem.</p>
          <p class="hero-fresh">Dữ liệu giỏ hàng cập nhật ngày ${ngay}</p>
        </div>
        <aside class="lx-xoay" id="lx-ho-so-xoay" aria-label="Hồ sơ tòa nhà trong giỏ hàng">
          <div class="lx-xoay-dau"><span>Hồ sơ đang mở</span><span class="lx-xoay-so"><span id="lx-xoay-i">01</span> / 06</span></div>
          <div class="lx-xoay-than is-vao" id="lx-xoay-than">${lxXoayItem(lxXoayDs()[0] || DB.buildings[0])}</div>
          <div class="lx-xoay-tien" aria-hidden="true"><span id="lx-xoay-vach"></span></div>
          <div class="lx-xoay-chan">
            <button type="button" class="lx-xoay-mo" onclick="lxXoayMo()">Xem hồ sơ</button>
            <button type="button" class="lx-xoay-dung" aria-pressed="false" onclick="lxXoayDung(this)">Tạm dừng</button>
          </div>
        </aside>
        </div>

        <div class="concierge-dock js-filter-zone">
          <div class="concierge-grid lx-tim">
            <div class="cf-field">
              <label class="cf-lbl" for="hero-district-sel">Khu vực</label>
              <select class="cf-ctrl" id="hero-district-sel" onchange="syncHeroWards()">
                <option value="">Tất cả 16 Quận</option>
                ${DB.districts.filter(d => d.count > 0).map(d => `<option value="${esc(d.name)}">${esc(d.name)} (${d.count} tòa)</option>`).join("")}
              </select>
            </div>
            <div class="cf-field">
              <label class="cf-lbl" for="hero-segment-sel">Phân khúc</label>
              <select class="cf-ctrl" id="hero-segment-sel">
                <option value="">Mọi phân khúc</option>
                <option value="Hạng A">Văn phòng Hạng A (${segCount("van-phong-hang-a.htm", s.gradeACount)})</option>
                <option value="Hạng B">Văn phòng Hạng B (${segCount("van-phong-hang-b.htm", s.gradeBCount)})</option>
                <option value="Hạng C">Văn phòng Hạng C (${segCount("van-phong-hang-c.htm", s.gradeCCount)})</option>
                <option value="Trọn gói">Văn phòng Trọn gói (${segCount("van-phong-tron-goi.htm", s.tronGoiCount)})</option>
                <option value="Nguyên căn">Tòa nhà Nguyên căn (${segCount("toa-nha-nguyen-can.htm", s.nguyenCanCount)})</option>
              </select>
            </div>
            <div class="cf-field">
              <label class="cf-lbl" for="hero-keyword-inp">Tên tòa nhà / Tuyến đường</label>
              <input class="cf-ctrl" id="hero-keyword-inp" type="text" placeholder="Bitexco, Lê Duẩn, M-Plaza, eTown..." onkeydown="if(event.key==='Enter'&&!event.isComposing){event.preventDefault();runConciergeSearch();}">
            </div>
            <button class="cf-btn" id="hero-search-btn" type="button" onclick="runConciergeSearch()">
              <svg class="ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>
              <span>Tìm kiếm</span>
            </button>
          </div>
          <details class="lx-them">
            <summary>Thêm tiêu chí: phường mới, mức giá</summary>
            <div class="lx-them-luoi">
              <div class="cf-field">
                <label class="cf-lbl" for="hero-ward-sel">Phường mới 2026</label>
                <select class="cf-ctrl" id="hero-ward-sel">
                  <option value="">Tất cả Phường mới</option>
                  ${DB.wards.map(w => `<option value="${esc(w.slug)}">${esc(w.name)} (${esc(w.dist)} · ${w.count})</option>`).join("")}
                </select>
              </div>
              <div class="cf-field">
                <label class="cf-lbl" for="hero-budget-sel">Mức giá (không bắt buộc)</label>
                <select class="cf-ctrl" id="hero-budget-sel">
                  <option value="">Mọi mức giá</option>
                  <option value="under15">Dưới 15 USD/m²</option>
                  <option value="15to28">15 – 28 USD/m²</option>
                  <option value="over28">Trên 28 USD/m²</option>
                </select>
              </div>
            </div>
          </details>
        </div>
        <div class="hero-quick js-filter-zone">
          <span class="hq-lbl">Truy cập nhanh</span>
          <button type="button" class="hq-chip" onclick="navigateSlug('van-phong-cho-thue-quan-1.htm')">Quận 1 (${DIST_BY_NAME.get("Quận 1")?.count || 294})</button>
          <button type="button" class="hq-chip" onclick="navigateSlug('van-phong-hang-a.htm')">Hạng A (${segCount("van-phong-hang-a.htm", s.gradeACount)} tòa)</button>
          <button type="button" class="hq-chip" onclick="navigateSlug('danh-sach-cac-phuong-sap-nhap-tai-tp-hcm-moi-nhat-2026.htm')">Bản đồ Phường mới 2026</button>
          <button type="button" class="hq-chip lx-hq-form" onclick="document.getElementById('concierge-cta-box').scrollIntoView({behavior:'smooth'})">Nhận hồ sơ 5 tòa</button>
        </div>
      </div>
    </section>

    <div class="lx-so-lieu">
      <div class="wrap lx-so-lieu-luoi">
        <div><div class="lx-so">${fmtNum(s.totalBuildings)}</div><p class="lx-so-chu">Tòa nhà có giá chào, phí quản lý và diện tích trống thật.</p></div>
        <div><div class="lx-so">${s.totalWardPages}</div><p class="lx-so-chu">Phường mới 2026 có văn phòng cho thuê, đối chiếu Nghị quyết 1685.</p></div>
        <div><div class="lx-so">15 phút</div><p class="lx-so-chu">Để nhận hồ sơ năm tòa phù hợp, trong giờ làm việc.</p></div>
      </div>
    </div>

    <div class="trust-logos-band">
      <div class="wrap trust-logos-row">
        <div class="trust-kicker"><strong>Được tin chọn bởi</strong>các doanh nghiệp trong nước &amp; quốc tế</div>
        <div class="logos-grid">
          ${(DB.company.clientLogos || []).slice(0, 6).map((l, idx) => {
            const src = typeof l === "string" ? l : l.src;
            const alt = typeof l === "string" ? `Khách hàng VietOffice ${idx + 1}` : l.name;
            return `<div class="logo-tile"><img src="${imgUrl(src)}" alt="${esc(alt)}" width="120" height="48" loading="lazy" decoding="async"></div>`;
          }).join("")}
        </div>
      </div>
    </div>

    <section class="lx-khoi lx-so-sanh lx-nen-nga" id="lx-so-sanh" aria-labelledby="lx-so-sanh-h">
      <div class="wrap">
        <div class="lx-so-sanh-dau">
          <div>
            <span class="sec-kicker">Trước khi mất cả tuần đi xem</span>
            <h2 class="sec-title" id="lx-so-sanh-h">Đừng đi xem khi chưa rõ tổng tiền.</h2>
          </div>
          <div class="lx-so-sanh-chu">
            <p class="sec-sub">Cùng diện tích và cùng Hạng A, nhưng tổng tiền mỗi tháng có thể chênh cả trăm triệu vì phí quản lý, tiền cọc và cách chia sàn.</p>
            <p class="sec-sub">Vì vậy VietOffice đặt sẵn 3 tòa thật ngay bên dưới: bấm chọn diện tích để thấy ngay tổng tiền thật trước khi hẹn đi xem.</p>
          </div>
        </div>
        <figure class="lx-to">
          <div class="lx-to-dau">
            <div class="lx-to-meta">
              <span class="lx-to-nhan">So sánh thực tế · 3 tòa Hạng A</span>
              <div class="lx-to-legend" aria-hidden="true">
                <span><i class="lx-dot-rent"></i>Thuê net</span>
                <span><i class="lx-dot-pql"></i>Phí quản lý</span>
                <span><i class="lx-dot-vat"></i>VAT 10%</span>
              </div>
            </div>
            <div class="lx-to-chon">
              <span class="lx-to-nhan" id="lx-to-chon-nhan">Diện tích <span id="lx-to-dien-tich">${lxToArea} m²</span></span>
              <div class="lx-dien-tich" role="group" aria-labelledby="lx-to-chon-nhan">
                ${LX_TO_AREAS.map(a => `<button type="button" data-lx-area="${a}" aria-pressed="${a === lxToArea}" onclick="setLxArea(${a}, this)">${a} m²</button>`).join("")}
              </div>
            </div>
          </div>
          <div class="lx-chenh-bar" id="lx-chenh-bar" aria-live="polite">${lxChenhHtml(lxToArea)}</div>
          <div class="lx-ho-so" id="lx-ho-so-grid">${lxHoSo(lxToArea)}</div>
          <div class="lx-to-chan">
            <figcaption>Tính từ dữ liệu VietOffice ngày ${ngay} (tỷ giá tham khảo 25.500 VNĐ/USD). Chưa gồm phí gửi xe và điện lạnh ngoài giờ.</figcaption>
            <button type="button" class="lx-to-mo-cmp" onclick="openCompareModal()">So sánh 4 tòa bất kỳ trong ${fmtNum(DB.buildings.length)} tòa ${ICO_ARROW_R}</button>
          </div>
        </figure>
      </div>
    </section>

    <section class="lx-khoi lx-nen-giay" id="khu-vuc">
      <div class="wrap">
        <div class="sec-hd">
          <div>
            <span class="sec-kicker">Chọn theo khu vực</span>
            <h2 class="sec-title">Văn phòng cho thuê theo Quận &amp; Phường mới</h2>
            <p class="sec-sub">Mỗi quận, mỗi phường mới mở ra đủ giỏ hàng và bảng giá của khu vực đó.</p>
          </div>
        </div>

        <div class="bento-grid">
          ${top5.map((d, i) => `
            <div class="${i === 0 ? "bento-feature-wrap" : ""}">
              <a class="bento-card${i === 0 ? " bento-feature" : ""}" href="https://vietoffice.vn/${d.slug}">
                <img src="${districtCover(d, false)}"${i === 0 ? ` srcset="${districtCover(d, false)} 480w, ${districtCover(d, true)} 1200w" sizes="(max-width: 767px) 92vw, 640px"` : ""} alt="Văn phòng cho thuê ${esc(d.name)}" width="${i === 0 ? 640 : 320}" height="${i === 0 ? 486 : 235}" loading="lazy" decoding="async">
                <div class="bento-scrim"></div>
                <div class="bento-content">
                  <div class="bento-top-meta"><span class="mono-idx">0${i + 1}</span><span class="bento-arrow">${ICO_ARROW_UR}</span></div>
                  <div>
                    <div class="bento-kicker">${esc(d.kicker)}</div>
                    <h3 class="bento-name">Văn phòng cho thuê ${esc(d.name)}</h3>
                    <div class="bento-stats"><span>${d.count} tòa nhà</span><span class="dot">·</span><span class="mono-val">Từ ${d.priceMin} USD/m²</span></div>
                  </div>
                </div>
              </a>
            </div>`).join("")}
        </div>

        <div class="support-wrap">
          <div class="support-hd">Các khu vực trọng điểm &amp; mở rộng khác tại TP. Hồ Chí Minh</div>
          <div class="support-grid-5">
            ${ext5.map(d => `
              <a class="support-row" href="https://vietoffice.vn/${d.slug}">
                <span class="sup-name">${esc(d.name)}</span>
                <span class="sup-meta">${d.count} tòa · Từ ${d.priceMin} USD/m²</span>
                <span class="sup-arrow">${ICO_ARROW_UR}</span>
              </a>`).join("")}
          </div>
          ${more.length ? `<details class="lx-them lx-them-quan js-filter-zone">
            <summary>${more.length} quận khác</summary>
            <div class="lx-them-chip">${more.map(d => `<button type="button" class="f-pill" onclick="navigateSlug('${d.slug}')">${esc(d.name)} (${d.count} tòa)</button>`).join("")}</div>
          </details>` : ""}
        </div>

        <div class="ward-dir-wrap">
          <div class="ward-head">
            <div>
              <div class="ward-kicker">Địa giới hành chính TP.HCM 2026 · Nghị quyết 1685/NQ-UBTVQH15</div>
              <h3 class="ward-title">Tra cứu văn phòng theo Phường mới sau sáp nhập</h3>
            </div>
            <span class="lx-ward-ghi">10 Phường trọng điểm lõi · Tra cứu đủ ${s.totalWardPages} Phường mới bên dưới</span>
          </div>
          <div class="ward-cols-5">
            ${tier1Cols.map(col => `
              <div>
                <div class="ward-col-lbl">${col.dist}</div>
                <div class="ward-links">
                  ${col.slugs.map(sl => {
                    const w = WARD_BY_SLUG.get(sl);
                    if (!w) return "";
                    return `<a class="ward-link" href="https://vietoffice.vn/${w.slug}"><span>${esc(w.name)} (${w.count})</span>${ICO_ARROW_R}</a>`;
                  }).join("")}
                </div>
              </div>`).join("")}
          </div>

          <div class="ward-js-explorer js-filter-zone">
            <div class="ward-js-top">
              <div class="ward-js-title">Tra cứu chuyển đổi Phường cũ sang ${s.totalWardPages} Phường mới 2026</div>
              <span class="ward-js-sub">Gõ tên phường cũ (Bến Nghé, Đa Kao, Võ Thị Sáu, Thảo Điền...) hoặc chọn Quận</span>
            </div>
            <div class="ward-js-controls">
              <input class="js-inp" id="home-ward-lookup-inp" type="text" aria-label="Tên phường cũ hoặc phường mới" placeholder="Nhập tên phường cũ hoặc phường mới (VD: Bến Nghé, Xuân Hòa, An Khánh)..." oninput="renderWardExplorer('home')">
              <select class="js-sel" id="home-ward-lookup-dist" aria-label="Lọc quận tra cứu phường mới" onchange="renderWardExplorer('home')">
                <option value="">Tất cả quận có dữ liệu phường mới</option>
                ${DB.districts.filter(d => d.wardSlugs.length > 0).map(d => `<option value="${esc(d.name)}">${esc(d.name)}</option>`).join("")}
              </select>
              <button type="button" class="js-btn" onclick="document.getElementById('home-ward-lookup-inp').value='Bến Nghé';renderWardExplorer('home');">Tra thử: Bến Nghé</button>
            </div>
            <div class="ward-js-results" id="home-ward-lookup-res"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="lx-khoi lx-phan-khuc lx-nen-nga">
      <div class="wrap">
        <div class="sec-hd">
          <div>
            <span class="sec-kicker">Chọn theo cách đội ngũ làm việc</span>
            <h2 class="sec-title">Ba nhu cầu, bảy loại không gian</h2>
          </div>
        </div>
        <div class="lx-dong-co">
          ${nhomPhanKhuc.map(n => `
            <div class="lx-nhom">
              <p class="lx-nhom-ten">${n.ten}</p>
              <p class="lx-nhom-mo">${n.mo}</p>
              ${n.o.map(x => `
                <a class="seg-cell" href="https://vietoffice.vn/${x.slug}">
                  <div class="seg-head"><h3 class="seg-title">${x.title}</h3><span class="seg-go">${ICO_ARROW_UR}</span></div>
                  <div class="seg-metric">${x.stat}</div>
                  <p class="seg-desc">${x.desc}</p>
                </a>`).join("")}
            </div>`).join("")}
        </div>
      </div>
    </section>

    <section class="lx-khoi lx-nen-giay" id="toa-nha-noi-bat">
      <div class="wrap">
        <div class="sec-hd">
          <div>
            <span class="sec-kicker">Giỏ hàng ${fmtNum(s.totalBuildings)} tòa nhà</span>
            <h2 class="sec-title">Các tòa nhà văn phòng tiêu biểu tại TP.HCM</h2>
          </div>
          <div class="filter-pills js-filter-zone">
            <button type="button" class="f-pill active" data-home-dist="ALL" onclick="filterHomePortfolio('ALL',this)">Tiêu biểu</button>
            <button type="button" class="f-pill" data-home-dist="Quận 1" onclick="filterHomePortfolio('Quận 1',this)">Quận 1</button>
            <button type="button" class="f-pill" data-home-dist="Quận 3" onclick="filterHomePortfolio('Quận 3',this)">Quận 3</button>
            <button type="button" class="f-pill" data-home-dist="Bình Thạnh" onclick="filterHomePortfolio('Bình Thạnh',this)">Bình Thạnh</button>
            <button type="button" class="f-pill" data-home-dist="Phú Nhuận" onclick="filterHomePortfolio('Phú Nhuận',this)">Phú Nhuận</button>
            <button type="button" class="f-pill" data-home-dist="Quận 2" onclick="filterHomePortfolio('Quận 2',this)">Quận 2</button>
            <button type="button" class="f-pill" data-home-dist="Tân Bình" onclick="filterHomePortfolio('Tân Bình',this)">Tân Bình</button>
            <button type="button" class="cmp-bar-trigger" id="sec-compare-btn" onclick="openCompareModal()">So sánh (<span class="cmp-count-val">0</span>/4)</button>
          </div>
        </div>

        <div id="home-search-banner" style="display:none;" class="search-res-bar js-filter-zone">
          <div id="home-search-banner-txt" class="lx-ket-qua"></div>
          <button type="button" class="cmp-btn-ghost" onclick="resetHomePortfolio()">Xóa bộ lọc</button>
        </div>

        <div class="portfolio-grid-4" id="portfolio-grid">
          ${default4.map(b => cardHtml(b, true)).join("")}
        </div>

        <div id="home-portfolio-pager"></div>

        <div class="nhom-cta lx-duoi-luoi">
          <button type="button" class="cmp-btn-ghost" id="btn-expand-12" onclick="toggleExpand12()">Xem thêm 12 tòa nhà tiêu biểu</button>
          <a class="hub-editorial-link" href="https://vietoffice.vn/van-phong-cho-thue-hcm.htm">Khám phá toàn bộ ${fmtNum(s.totalBuildings)} tòa nhà TP.HCM ${ICO_ARROW_UR}</a>
        </div>
      </div>
    </section>

    <section class="lx-khoi lx-nen-nga">
      <div class="wrap advisory-grid">
        <div>
          <span class="sec-kicker">Cách chúng tôi làm việc</span>
          <h2 class="advisory-lead">Từ cuộc gọi đầu tiên tới ngày nhận bàn giao.</h2>
          <ul class="lx-tran-an">
            <li>Bên thuê không trả phí tư vấn.</li>
            <li>Mọi điều khoản và chi phí nằm trong hồ sơ, trước buổi xem.</li>
            <li>Một chuyên viên khu vực đi cùng quý khách tới ngày bàn giao.</li>
          </ul>
          <button type="button" class="cmp-btn-primary" onclick="document.getElementById('concierge-cta-box').scrollIntoView({behavior:'smooth'})">Nhận hồ sơ 5 tòa</button>
        </div>
        <div class="protocol-list">
          <div class="protocol-item"><span class="p-num">01</span><div><div class="p-title">Nghe bài toán của đội ngũ</div><p class="p-desc">Số người, cách các phòng ban làm việc, thời điểm cần chuyển: năm phút trao đổi là đủ.</p></div></div>
          <div class="protocol-item"><span class="p-num">02</span><div><div class="p-title">Gửi hồ sơ 5–10 tòa</div><p class="p-desc">Chủ đầu tư, mặt sàn, giờ vận hành, điều khoản và chi phí của từng tòa, đặt cạnh nhau.</p></div></div>
          <div class="protocol-item"><span class="p-num">03</span><div><div class="p-title">Đi xem cùng ban quản lý</div><p class="p-desc">Chuyên viên khu vực sắp lịch và cùng quý khách kiểm tra hiện trạng kỹ thuật tại chỗ.</p></div></div>
          <div class="protocol-item"><span class="p-num">04</span><div><div class="p-title">Đàm phán và rà hợp đồng</div><p class="p-desc">Giá thuê, thời gian miễn phí thi công nội thất, điều khoản đặt cọc và bàn giao.</p></div></div>
        </div>
      </div>
    </section>

    <section class="lx-khoi lx-nen-giay sec-compact" id="concierge-cta-box">
      <div class="wrap">
        <div class="concierge-cta">
          <div>
            <span class="sec-kicker">Tư vấn riêng · phản hồi trong 15 phút giờ làm việc</span>
            <h2 class="cta-h2">Cho chúng tôi biết đội ngũ cần gì.</h2>
            <p class="cta-sub">Chuyên viên phụ trách khu vực gửi hồ sơ 5 tòa đang có diện tích trống phù hợp với đội ngũ.</p>
          </div>
          <form class="cta-form js-filter-zone" novalidate onsubmit="return submitLead(event,'home')">
            <div class="lx-truong"><label for="cta-company-input">Họ tên hoặc doanh nghiệp *</label><input class="cta-input" id="cta-company-input" type="text" placeholder="Người phụ trách · Tên doanh nghiệp" autocomplete="name" required></div>
            <div class="lx-truong"><label for="cta-phone-input">Số điện thoại hoặc Zalo *</label><input class="cta-input" id="cta-phone-input" type="tel" placeholder="Số Zalo hoặc di động nhận hồ sơ" autocomplete="tel" required></div>
            <div class="lx-truong cta-input-wide"><label for="cta-need-input">Nhu cầu mặt bằng của đội ngũ</label><input class="cta-input" id="cta-need-input" type="text" placeholder="Quy mô nhân sự, khu vực ưu tiên, ngân sách dự kiến hoặc ngày cần nhận bàn giao..."></div>
            <button type="submit" class="cta-submit">Nhận hồ sơ 5 tòa</button>
            <div id="form-confirm-home" class="form-confirm">Đã nhận yêu cầu. Hồ sơ được gửi trong 15 phút giờ làm việc.</div>
            <p class="lead-privacy">Thông tin chỉ dùng để VietOffice liên hệ tư vấn cho quý khách.</p>
          </form>
        </div>
      </div>
    </section>

    <section class="lx-khoi lx-nen-nga">
      <div class="wrap">
        <div class="sec-hd">
          <div>
            <span class="sec-kicker">Góc nhìn thị trường &amp; pháp lý 2026</span>
            <h2 class="sec-title">Cẩm nang thuê văn phòng TP.HCM</h2>
          </div>
          <button type="button" class="cmp-btn-ghost" onclick="navigateSlug('tin-tuc.htm')">Xem đủ ${DB.articles.length} bài nghiên cứu →</button>
        </div>
        <div class="journal-grid">
          ${top3Arts.map(a => `
            <a class="jcard" href="https://vietoffice.vn/${a.slug}">
              <div class="jmedia"><img src="${thumbUrl(a.cover)}" alt="${esc(a.h1)}" width="420" height="270" loading="lazy" decoding="async"></div>
              <div class="jmeta"><span>${esc(a.cat)}</span><span>·</span><span>${a.readMin} phút đọc</span></div>
              <h3 class="jtitle">${esc(a.h1)}</h3>
              <p class="jexc">${esc(clipCau(a.excerpt))}</p>
              <div class="jmore">Đọc chi tiết ${ICO_ARROW_R}</div>
            </a>`).join("")}
        </div>
      </div>
    </section>
  </div>`;
}


function renderDistrictHub(d) {
  const allBldgs = getDistrictBuildings(d);
  const dWards = (d.wardSlugs || []).map(s => WARD_BY_SLUG.get(s)).filter(Boolean).slice(0, 4);
  const siblings = DB.districts.filter(x => x.slug !== d.slug && x.count >= 30).slice(0, 4);
  const maxChartP = Math.max(40, ...dWards.map(w => w.priceMax || 0), d.priceMax || 50);
  const heroPhoto = imgUrl(d.img || (allBldgs[0] && allBldgs[0].imgs[0]) || DB.company.hero);

  const gRows = ["Hạng A", "Hạng B", "Hạng C"].map(g => {
    const st = d.gradeStats && d.gradeStats[g];
    if (!st) return "";
    const fitout = g === "Hạng A" ? "30 – 45 ngày" : (g === "Hạng B" ? "15 – 30 ngày" : "7 – 15 ngày");
    return `<tr><td><strong>Văn phòng ${g}</strong> (${st.count} tòa)</td><td class="mono-val">${st.pMin} – ${st.pMax} USD/m²</td><td class="mono-val">${st.pqlMin} – ${st.pqlMax} USD/m²</td><td>${fitout}</td></tr>`;
  }).filter(Boolean).join("");

  const topArts = DB.articles.slice(0, 2);

  const gs = g => (d.gradeStats && d.gradeStats[g] && d.gradeStats[g].count) || 0;
  return `<div class="lx-home lx-hub">
    <section class="ed-hero-photo" style="--lx-hero-img:url('${heroPhoto}')">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="https://vietoffice.vn/">Trang chủ</a>
          <span>/</span>
          <a href="https://vietoffice.vn/van-phong-cho-thue-hcm.htm">Văn phòng cho thuê TP.HCM</a>
          <span>/</span>
          <span>${esc(d.name)}</span>
        </nav>

        <div class="ed-hero-split">
          <div>
            <div class="hero-eyebrow">${esc(d.kicker)} · TP. Hồ Chí Minh</div>
            <h1 class="ed-h1" id="tpl2-h1">Văn Phòng Cho Thuê <em>${esc(d.name)}</em> — ${d.count} Tòa Nhà Thực Tế</h1>
            <p class="ed-lead">${esc(clipCau(d.intro, 300) || `Danh mục đầy đủ ${d.count} cao ốc văn phòng cho thuê tại ${d.name}, cập nhật trực tiếp giá chào thuê net (${d.priceMin}–${d.priceMax} USD/m²), phí quản lý và địa giới Phường mới 2026.`)}</p>
            <button type="button" class="lx-hero-cta" onclick="lxXemDs()">Xem danh sách ${d.count} tòa nhà <span aria-hidden="true">↓</span></button>
          </div>

          <div class="market-index-card">
            <div class="mic-kicker">${esc(d.name)} trong giỏ hàng VietOffice</div>
            <div class="mic-grid">
              <div class="mic-cell"><div class="mic-val">${d.count} <span>tòa</span></div><div class="mic-lbl">Cao ốc Hạng A, B, C, Trọn gói &amp; Nguyên căn</div></div>
              <div class="mic-cell"><div class="mic-val">${d.wardSlugs.length} <span>Phường</span></div><div class="mic-lbl">Phường mới 2026 có nguồn cung</div></div>
              <div class="mic-cell"><div class="mic-val">${gs("Hạng A")} · ${gs("Hạng B")} · ${gs("Hạng C")}</div><div class="mic-lbl">Trong đó Hạng A · B · C</div></div>
              <div class="mic-cell"><div class="mic-val">${d.priceMin}–${d.priceMax} <span>USD</span></div><div class="mic-lbl">Giá chào thuê / m² (trung vị ${d.priceMed} USD)</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${dWards.length ? `
    <section class="lx-khoi lx-nen-nga">
      <div class="wrap">
        <div class="sec-hd">
          <div>
            <span class="sec-kicker">Phường trong quận</span>
            <h2 class="sec-title">${dWards.length} Tiểu khu Phường mới trọng điểm tại ${esc(d.name)}</h2>
            <p class="sec-sub">Số lượng cao ốc và mặt bằng giá thuê thực tế thống kê trực tiếp từ giỏ hàng VietOffice.</p>
          </div>
        </div>

        <div class="submarket-grid-${dWards.length >= 4 ? "4" : "3"}">
          ${dWards.map((w, idx) => `
            <a class="sm-card" href="https://vietoffice.vn/${w.slug}">
              <div>
                <div class="sm-top"><span class="sm-idx">Phường mới 2026</span>${ICO_ARROW_UR}</div>
                <h3 class="sm-name">${esc(w.name)}</h3>
                <div class="sm-price">${w.count} tòa · ${w.priceMin} – ${w.priceMax} USD/m²</div>
                <p class="sm-desc">${esc(getWardOldInfo(w))}</p>
              </div>
              <div class="sm-foot"><span>${esc((w.streets || []).slice(0, 2).join(" · ") || d.name)}</span><strong>Trung vị ${w.priceMed} USD/m²</strong></div>
            </a>`).join("")}
        </div>

        <div class="chart-panel">
          <div>
            <span class="sec-kicker">Giá theo phường</span>
            <h3 class="lx-hub-h3">Mặt bằng giá thuê theo Phường mới ${esc(d.name)}</h3>
            <p class="lx-hub-ghi">Biên độ giá chào của từng phường, đặt cạnh nhau.</p>
          </div>
          <div class="chart-bar-list">
            ${dWards.map(w => {
              const leftPct = Math.max(2, Math.min(70, Math.round((w.priceMin / maxChartP) * 100)));
              const widthPct = Math.max(12, Math.min(98 - leftPct, Math.round(((w.priceMax - w.priceMin) / maxChartP) * 100)));
              return `<div class="cb-row"><span class="cb-name">${esc(w.name)}</span><div class="cb-track"><div class="cb-range" style="left:${leftPct}%;width:${widthPct}%;"></div></div><span class="cb-val">${w.priceMin} – ${w.priceMax} USD/m²</span></div>`;
            }).join("")}
          </div>
        </div>
      </div>
    </section>` : ""}

    <section class="lx-khoi lx-nen-giay">
      <div class="wrap">
        <div class="sec-hd">
          <div>
            <span class="sec-kicker">Giỏ hàng ${esc(d.name)}</span>
            <h2 class="sec-title">Danh sách ${d.count} tòa nhà văn phòng tại ${esc(d.name)}</h2>
          </div>
          <div class="lx-khop">Khớp <strong id="listing-count-lbl">${allBldgs.length}</strong> tòa nhà</div>
        </div>

        <div class="filter-ribbon js-filter-zone">
          <div class="filter-row">
            <div class="filter-pills">
              <button type="button" class="f-pill active" data-flt-grade="ALL" onclick="setListFilter('grade','ALL',this)">Mọi hạng</button>
              ${["Hạng A", "Hạng B", "Hạng C", "Trọn gói", "Nguyên căn"].map(g => `<button type="button" class="f-pill" data-flt-grade="${g}" onclick="setListFilter('grade','${g}',this)">${g}</button>`).join("")}
            </div>
            <div class="filter-selects">
              <select class="js-sel" aria-label="Lọc mức giá" onchange="setListFilter('price',this.value)">
                <option value="ALL">Mọi mức giá</option>
                <option value="under18">Dưới 18 USD/m²</option>
                <option value="18to32">18 – 32 USD/m²</option>
                <option value="over32">Trên 32 USD/m²</option>
              </select>
              <select class="js-sel" aria-label="Lọc theo Hướng" onchange="setListFilter('dir',this.value)">
                <option value="ALL">Mọi Hướng</option>
                <option value="Đông">Đông</option><option value="Tây">Tây</option>
                <option value="Nam">Nam</option><option value="Bắc">Bắc</option>
                <option value="Đông Nam">Đông Nam</option><option value="Đông Bắc">Đông Bắc</option>
                <option value="Tây Nam">Tây Nam</option><option value="Tây Bắc">Tây Bắc</option>
              </select>
              <input class="js-inp lx-tim-o" type="text" aria-label="Tìm tên tòa hoặc tên đường" placeholder="Tìm tên tòa / tên đường..." oninput="setListFilter('q',this.value)">
              <select class="js-sel" aria-label="Sắp xếp giá" onchange="setListFilter('sort',this.value)">
                <option value="default">Sắp xếp: Tiêu biểu</option>
                <option value="asc">Giá thấp → cao</option>
                <option value="desc">Giá cao → thấp</option>
              </select>
              <button type="button" class="cmp-bar-trigger" onclick="openCompareModal()">So sánh (<span class="cmp-count-val">0</span>/4)</button>
            </div>
          </div>
        </div>

        <div class="portfolio-grid-4" id="active-listing-grid"></div>
        <div id="active-listing-pager"></div>
      </div>
    </section>

    <section class="lx-khoi lx-nen-nga">
      <div class="wrap">
        ${gRows ? `
        <div class="lx-hub-khoi">
          <span class="sec-kicker">Theo hạng tòa nhà</span>
          <h2 class="sec-title">Khung chi phí theo phân hạng tại ${esc(d.name)}</h2>
          <div class="data-table-wrap">
            <table class="vo-table">
              <thead><tr><th>Phân hạng</th><th>Giá thuê net</th><th>Phí quản lý (PQL)</th><th>Miễn phí thi công (Fit-out)</th></tr></thead>
              <tbody>${gRows}</tbody>
            </table>
          </div>
        </div>` : ""}

        <div class="hub-directory-strip">
          <div>
            <span class="sec-kicker">Lựa chọn theo phân hạng</span>
            <h3 class="lx-hub-h3">Mở rộng theo tiêu chuẩn tòa nhà</h3>
            <div class="hub-links-row">
              <a class="hub-editorial-link" href="https://vietoffice.vn/van-phong-hang-a.htm">Văn phòng Hạng A (${segCount("van-phong-hang-a.htm", DB.stats.gradeACount)} tòa) ${ICO_ARROW_UR}</a>
              <a class="hub-editorial-link" href="https://vietoffice.vn/van-phong-hang-b.htm">Văn phòng Hạng B (${DB.stats.gradeBCount} tòa) ${ICO_ARROW_UR}</a>
              <a class="hub-editorial-link" href="https://vietoffice.vn/van-phong-cho-thue-hcm.htm">Toàn bộ TP.HCM ${ICO_ARROW_UR}</a>
            </div>
          </div>
          <div>
            <span class="sec-kicker">Khu vực lân cận ${esc(d.name)}</span>
            <h3 class="lx-hub-h3">Các quận liền kề</h3>
            <div class="hub-links-row">
              ${siblings.map(sd => `<a class="hub-editorial-link" href="https://vietoffice.vn/${sd.slug}">${esc(sd.name)} (${sd.count} tòa · từ ${sd.priceMin}$) ${ICO_ARROW_UR}</a>`).join("")}
            </div>
          </div>
        </div>

        <div class="lx-hub-khoi lx-hub-cam-nang">
          <span class="sec-kicker">Tài liệu tham khảo &amp; Giải đáp</span>
          <h2 class="sec-title">Cẩm nang thuê văn phòng ${esc(d.name)}</h2>
          <div class="journal-grid-2">
            ${topArts.map(a => `
              <a class="jcard" href="https://vietoffice.vn/${a.slug}">
                <div class="jmedia"><img src="${thumbUrl(a.cover)}" alt="${esc(a.h1)}" width="420" height="270" loading="lazy" decoding="async"></div>
                <div class="jmeta"><span>${esc(a.cat)}</span></div>
                <h3 class="jtitle">${esc(a.h1)}</h3>
                <div class="jmore">Đọc chi tiết ${ICO_ARROW_R}</div>
              </a>`).join("")}
          </div>
          <div class="faq-list">
            <details class="faq-item" open><summary>Tổng chi phí thuê thực tế tại ${esc(d.name)} gồm những khoản nào?</summary><p>Năm khoản: tiền thuê net (${d.priceMin}–${d.priceMax} USD/m²), phí quản lý (${d.pqlMin}–${d.pqlMax} USD/m²), VAT 10% trên hai khoản này, phí gửi xe, và điện lạnh hoặc ngoài giờ tùy tòa nhà.</p></details>
            <details class="faq-item"><summary>${esc(d.name)} sau sáp nhập 2026 gồm những Phường mới trọng điểm nào?</summary><p>${d.wardSlugs.length} phường mới có văn phòng cho thuê: ${dWards.map(w => `${w.name} (${w.count} tòa)`).join(", ") || esc(d.name)}.</p></details>
          </div>
        </div>
      </div>
    </section>
  </div>`;
}


function renderStreetHub(st) {
  const allBldgs = getStreetBuildings(st);
  const parentDist = DIST_BY_NAME.get(phoBien(allBldgs.map(bDist).filter(dn => DIST_BY_NAME.has(dn)).concat(st.dists))) || DB.districts[0];
  const wards = st.wardSlugs.map(sl => WARD_BY_SLUG.get(sl)).filter(Boolean)
    .map(w => ({ w, n: allBldgs.filter(b => String(b.wardSlug || "").toLowerCase() === w.slug.toLowerCase()).length }))
    .sort((a, b) => b.n - a.n);
  const wardTxt = wards.length > 3
    ? `${wards.slice(0, 3).map(x => x.w.name).join(", ")} và ${wards.length - 3} phường khác`
    : wards.map(x => x.w.name).join(", ");
  const distTxt = st.dists.join(", ") || parentDist.name;
  const gan = STREETS.filter(x => x.slug !== st.slug && x.dists.some(dn => st.dists.includes(dn))).slice(0, 6);
  const rank = b => (b.grade === "Hạng A" ? 3 : b.grade === "Hạng B" ? 2 : 1);
  const cover = allBldgs.filter(b => lxDangChoThue(b) && (b.imgs || []).length).sort((x, y) => rank(y) - rank(x))[0];
  const heroPhoto = imgUrl((cover && cover.imgs[0]) || parentDist.img || DB.company.hero);
  const hangA = allBldgs.filter(b => b.grade === "Hạng A" && lxDangChoThue(b)).map(b => lxGonTen(b.name));
  const [gA, gB, gC] = st.grades;

  return `<div class="lx-home lx-hub lx-duong">
    <section class="ed-hero-photo" style="--lx-hero-img:url('${heroPhoto}')">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="https://vietoffice.vn/">Trang chủ</a>
          <span>/</span>
          <a href="https://vietoffice.vn/${parentDist.slug}">${esc(parentDist.name)}</a>
          <span>/</span>
          <span>Đường ${esc(st.name)}</span>
        </nav>

        <div class="ed-hero-split">
          <div>
            <div class="hero-eyebrow">Trục đường · ${esc(distTxt)}</div>
            <h1 class="ed-h1" id="tpl2c-h1">Văn Phòng Cho Thuê <em>Đường ${esc(st.name)}</em> — ${st.count} Tòa Nhà</h1>
            <p class="ed-lead">Đường ${esc(st.name)} có ${st.count} tòa văn phòng trong giỏ hàng VietOffice, thuộc ${esc(wardTxt || distTxt)}. Hồ sơ từng tòa ghi hạng, mặt sàn, phí quản lý và điều khoản thuê.</p>
            <button type="button" class="lx-hero-cta" onclick="lxXemDs()">Xem danh sách ${st.count} tòa nhà <span aria-hidden="true">↓</span></button>
          </div>

          <div class="market-index-card">
            <div class="mic-kicker">Đường ${esc(st.name)} trong giỏ hàng VietOffice</div>
            <div class="mic-grid">
              <div class="mic-cell"><div class="mic-val">${st.count} <span>tòa</span></div><div class="mic-lbl">Tòa văn phòng dọc trục đường</div></div>
              <div class="mic-cell"><div class="mic-val">${gA} · ${gB} · ${gC}</div><div class="mic-lbl">Trong đó Hạng A · B · C</div></div>
              <div class="mic-cell"><div class="mic-val">${wards.length || 1} <span>Phường</span></div><div class="mic-lbl">Phường mới 2026 có trục đường đi qua</div></div>
              ${st.priceMax > 0 ? `<div class="mic-cell"><div class="mic-val">${st.priceMin}–${st.priceMax} <span>USD</span></div><div class="mic-lbl">Giá chào thuê / m² (trung vị ${st.priceMed} USD)</div></div>` : ""}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="lx-khoi lx-nen-giay">
      <div class="wrap">
        <div class="sec-hd">
          <div>
            <span class="sec-kicker">Giỏ hàng đường ${esc(st.name)}</span>
            <h2 class="sec-title">Danh sách ${st.count} tòa nhà văn phòng trên đường ${esc(st.name)}</h2>
          </div>
          <div class="lx-khop">Khớp <strong id="listing-count-lbl">${allBldgs.length}</strong> tòa nhà</div>
        </div>

        <div class="filter-ribbon js-filter-zone">
          <div class="filter-row">
            <div class="filter-pills">
              <button type="button" class="f-pill active" data-flt-grade="ALL" onclick="setListFilter('grade','ALL',this)">Mọi hạng</button>
              ${["Hạng A", "Hạng B", "Hạng C"].filter((g, i) => st.grades[i] > 0).map(g => `<button type="button" class="f-pill" data-flt-grade="${g}" onclick="setListFilter('grade','${g}',this)">${g}</button>`).join("")}
            </div>
            <div class="filter-selects">
              <select class="js-sel" aria-label="Lọc mức giá" onchange="setListFilter('price',this.value)">
                <option value="ALL">Mọi mức giá</option>
                <option value="under18">Dưới 18 USD/m²</option>
                <option value="18to32">18 – 32 USD/m²</option>
                <option value="over32">Trên 32 USD/m²</option>
              </select>
              <select class="js-sel" aria-label="Sắp xếp giá" onchange="setListFilter('sort',this.value)">
                <option value="default">Sắp xếp: Tiêu biểu</option>
                <option value="asc">Giá thấp → cao</option>
                <option value="desc">Giá cao → thấp</option>
              </select>
              <button type="button" class="cmp-bar-trigger" onclick="openCompareModal()">So sánh (<span class="cmp-count-val">0</span>/4)</button>
            </div>
          </div>
        </div>

        <div class="portfolio-grid-4" id="active-listing-grid"></div>
        <div id="active-listing-pager"></div>
      </div>
    </section>

    <section class="lx-khoi lx-nen-nga">
      <div class="wrap">
        ${wards.length ? `
        <div class="sec-hd">
          <div>
            <span class="sec-kicker">Phường trên trục đường</span>
            <h2 class="sec-title">Đường ${esc(st.name)} đi qua ${wards.length} phường mới</h2>
            <p class="sec-sub">Số tòa trên trục đường đặt cạnh tổng nguồn cung của từng phường.</p>
          </div>
        </div>
        <div class="submarket-grid-${Math.min(wards.length, 4)}">
          ${wards.slice(0, 4).map(({ w, n }) => `
            <a class="sm-card" href="https://vietoffice.vn/${w.slug}">
              <div>
                <div class="sm-top"><span class="sm-idx">${esc(w.dist)}</span>${ICO_ARROW_UR}</div>
                <h3 class="sm-name">${esc(w.name)}</h3>
                <div class="sm-price">${n} tòa trên đường ${esc(st.name)}</div>
                <p class="sm-desc">${esc(getWardOldInfo(w))}</p>
              </div>
              <div class="sm-foot"><span>Toàn phường</span><strong>${w.count} tòa</strong></div>
            </a>`).join("")}
        </div>` : ""}

        <div class="hub-directory-strip">
          <div>
            <span class="sec-kicker">Khu vực của trục đường</span>
            <h3 class="lx-hub-h3">Quận và phân hạng</h3>
            <div class="hub-links-row">
              ${st.dists.slice(0, 2).map(dn => DIST_BY_NAME.get(dn)).filter(Boolean).map(dd => `<a class="hub-editorial-link" href="https://vietoffice.vn/${dd.slug}">Văn phòng cho thuê ${esc(dd.name)} (${dd.count} tòa) ${ICO_ARROW_UR}</a>`).join("")}
              ${gA ? `<a class="hub-editorial-link" href="https://vietoffice.vn/van-phong-hang-a.htm">Văn phòng Hạng A TP.HCM ${ICO_ARROW_UR}</a>` : `<a class="hub-editorial-link" href="https://vietoffice.vn/van-phong-hang-b.htm">Văn phòng Hạng B TP.HCM ${ICO_ARROW_UR}</a>`}
            </div>
          </div>
          ${gan.length ? `
          <div>
            <span class="sec-kicker">Trục đường cùng khu vực</span>
            <h3 class="lx-hub-h3">Các trục văn phòng lân cận</h3>
            <div class="hub-links-row">
              ${gan.map(x => `<a class="hub-editorial-link" href="https://vietoffice.vn/${x.slug}">Đường ${esc(x.name)} (${x.count} tòa) ${ICO_ARROW_UR}</a>`).join("")}
            </div>
          </div>` : ""}
        </div>

        <div class="lx-hub-khoi lx-hub-cam-nang">
          <span class="sec-kicker">Giải đáp</span>
          <h2 class="sec-title">Thuê văn phòng đường ${esc(st.name)}</h2>
          <div class="faq-list">
            ${gA && hangA.length ? `<details class="faq-item" open><summary>Đường ${esc(st.name)} có những tòa văn phòng Hạng A nào?</summary><p>${gA} tòa Hạng A${hangA.length < gA ? `, ${hangA.length} tòa đang cho thuê` : ", đều đang cho thuê"}: ${esc(hangA.slice(0, 6).join(", "))}${hangA.length > 6 ? ` và ${hangA.length - 6} tòa khác` : ""}.</p></details>` : ""}
            ${wards.length ? `<details class="faq-item"${gA && hangA.length ? "" : " open"}><summary>Đường ${esc(st.name)} thuộc những phường nào sau sáp nhập 2026?</summary><p>${wards.map(x => `${esc(x.w.name)} (${esc(x.w.dist)}, ${x.n} tòa)`).join(", ")}.</p></details>` : ""}
            ${st.priceMax > 0 ? `<details class="faq-item"><summary>Tổng chi phí thuê văn phòng đường ${esc(st.name)} gồm những khoản nào?</summary><p>Tiền thuê net ${st.priceMin}–${st.priceMax} USD/m² (trung vị ${st.priceMed} USD/m²)${st.pqlMax > 0 ? `, phí quản lý ${st.pqlMin}–${st.pqlMax} USD/m²` : ""}, VAT 10% trên hai khoản này, phí gửi xe, và điện lạnh hoặc ngoài giờ tùy tòa nhà.</p></details>` : ""}
          </div>
        </div>
      </div>
    </section>
  </div>`;
}


function renderSegmentHub(seg) {
  const allBldgs = getSegmentBuildings(seg);
  const heroPhoto = imgUrl((allBldgs[0] && allBldgs[0].imgs[0]) || DB.company.hero);
  const isMonthMode = seg.priceUnit === "USD/tháng";
  const topDists = DB.districts.filter(d => allBldgs.some(b => b.dist === d.name)).slice(0, 6);

  return `<div class="lx-home lx-hub">
    <section class="ed-hero-photo" style="--lx-hero-img:url('${heroPhoto}')">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="https://vietoffice.vn/">Trang chủ</a>
          <span>/</span>
          ${seg.slug !== "van-phong-cho-thue-hcm.htm" ? `<a href="https://vietoffice.vn/van-phong-cho-thue-hcm.htm">TP.HCM</a><span>/</span>` : ""}
          <span>${esc(seg.short)}</span>
        </nav>
        <div class="ed-hero-split">
          <div>
            <div class="hero-eyebrow">${esc(seg.kicker)}</div>
            <h1 class="ed-h1">${esc(seg.h1)} — <em>${fmtNum(seg.count || allBldgs.length)} Tòa Nhà</em></h1>
            <p class="ed-lead">${esc(clipCau(seg.intro, 300) || `Danh mục đầy đủ ${fmtNum(seg.count || allBldgs.length)} tòa nhà thuộc phân khúc ${seg.name} đang cho thuê tại TP.HCM, cập nhật trực tiếp giá chào thuê và thông số vận hành.`)}</p>
            <button type="button" class="lx-hero-cta" onclick="lxXemDs()">Xem danh sách ${fmtNum(seg.count || allBldgs.length)} tòa nhà <span aria-hidden="true">↓</span></button>
          </div>
          <div class="market-index-card">
            <div class="mic-kicker">${esc(seg.short)} trong giỏ hàng VietOffice</div>
            <div class="mic-grid">
              <div class="mic-cell"><div class="mic-val">${fmtNum(seg.count || allBldgs.length)} <span>tòa</span></div><div class="mic-lbl">Nguồn cung thực tế toàn TP.HCM</div></div>
              <div class="mic-cell"><div class="mic-val">${topDists.length}+ <span>Quận</span></div><div class="mic-lbl">Phân bổ khắp trung tâm &amp; cửa ngõ</div></div>
              ${seg.priceMax > 0 ? `<div class="mic-cell"><div class="mic-val">${fmtNum(seg.priceMed)} <span>${esc(seg.priceUnit)}</span></div><div class="mic-lbl">Mức giá trung vị</div></div>
              <div class="mic-cell"><div class="mic-val">${fmtNum(seg.priceMin)}–${fmtNum(seg.priceMax)} <span>${esc(seg.priceUnit)}</span></div><div class="mic-lbl">Khung giá</div></div>` : ""}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="lx-khoi lx-nen-giay">
      <div class="wrap">
        <div class="sec-hd">
          <div>
            <span class="sec-kicker">Chọn theo quận</span>
            <h2 class="sec-title">Danh sách ${esc(seg.name)} tại TP.HCM</h2>
          </div>
          <div class="lx-khop">Khớp <strong id="listing-count-lbl">${allBldgs.length}</strong> tòa nhà</div>
        </div>

        <div class="filter-ribbon js-filter-zone">
          <div class="filter-row">
            <div class="filter-pills">
              <button type="button" class="f-pill active" data-flt-dist="ALL" onclick="setListFilter('dist','ALL',this)">Tất cả Quận</button>
              ${topDists.map(d => `<button type="button" class="f-pill" data-flt-dist="${esc(d.name)}" onclick="setListFilter('dist','${esc(d.name)}',this)">${esc(d.name)}</button>`).join("")}
            </div>
            <div class="filter-selects">
              ${!isMonthMode ? `
              <select class="js-sel" aria-label="Lọc mức giá" onchange="setListFilter('price',this.value)">
                <option value="ALL">Mọi mức giá</option>
                <option value="under18">Dưới 18 USD/m²</option>
                <option value="18to32">18 – 32 USD/m²</option>
                <option value="over32">Trên 32 USD/m²</option>
              </select>` : ""}
              <input class="js-inp lx-tim-o" type="text" aria-label="Tìm tên tòa hoặc tuyến đường" placeholder="Tìm tên tòa / tuyến đường..." oninput="setListFilter('q',this.value)">
              <select class="js-sel" aria-label="Sắp xếp" onchange="setListFilter('sort',this.value)">
                <option value="default">Sắp xếp: Tiêu biểu</option>
                <option value="asc">Giá thấp → cao</option>
                <option value="desc">Giá cao → thấp</option>
              </select>
              <button type="button" class="cmp-bar-trigger" onclick="openCompareModal()">So sánh (<span class="cmp-count-val">0</span>/4)</button>
            </div>
          </div>
        </div>

        <div class="portfolio-grid-4" id="active-listing-grid"></div>
        <div id="active-listing-pager"></div>
      </div>
    </section>

    <section class="lx-khoi lx-nen-nga">
      <div class="wrap">
        <div class="hub-directory-strip">
          <div>
            <span class="sec-kicker">Khám phá theo Quận trọng điểm</span>
            <h3 class="lx-hub-h3">Chuyển nhanh sang từng Quận</h3>
            <div class="hub-links-row">
              ${DB.districts.slice(0, 6).map(d => `<a class="hub-editorial-link" href="https://vietoffice.vn/${d.slug}">${esc(d.name)} (${d.count} tòa) ${ICO_ARROW_UR}</a>`).join("")}
            </div>
          </div>
          <div>
            <span class="sec-kicker">Phân khúc liên quan</span>
            <h3 class="lx-hub-h3">Các mô hình văn phòng khác</h3>
            <div class="hub-links-row">
              ${DB.segments.filter(x => x.slug !== seg.slug).slice(0, 5).map(x => `<a class="hub-editorial-link" href="https://vietoffice.vn/${x.slug}">${esc(x.short)} ${ICO_ARROW_UR}</a>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>`;
}


function renderWardHub(w) {
  const allBldgs = getWardBuildings(w);
  const parentDist = DIST_BY_NAME.get(w.dist) || DB.districts[0];
  const siblings = DB.wards.filter(x => x.dist === w.dist && x.slug !== w.slug && x.count > 0).slice(0, 3);
  const topStreets = (w.streets || []).slice(0, 4);
  const heroPhoto = imgUrl((allBldgs[0] && allBldgs[0].imgs[0]) || parentDist.img || DB.company.hero);
  const top2Arts = DB.articles.slice(0, 2);

  return `
    <section class="ed-hero-photo" style="background:linear-gradient(104deg, rgba(4, 21, 38, 0.92) 0%, rgba(6, 35, 60, 0.84) 55%, rgba(0, 56, 96, 0.72) 100%), url('${heroPhoto}') center / cover no-repeat;">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="https://vietoffice.vn/">Trang chủ</a>
          <span>/</span>
          <a href="https://vietoffice.vn/van-phong-cho-thue-hcm.htm">TP.HCM</a>
          <span>/</span>
          <a href="https://vietoffice.vn/${parentDist.slug}">${esc(parentDist.name)}</a>
          <span>/</span>
          <span>${esc(w.name)}</span>
        </nav>

        <div class="ed-hero-split">
          <div>
            <div class="hero-eyebrow">Địa giới hành chính mới 2026 · Nghị quyết 1685/NQ-UBTVQH15</div>
            <h1 class="ed-h1" id="tpl3-h1">Văn Phòng Cho Thuê <em>${esc(w.name)}</em> (${esc(parentDist.name)})</h1>
            <p class="ed-lead">${esc(getWardOldInfo(w))} — quy tụ ${w.count} tòa nhà văn phòng đang cho thuê thực tế với mức giá từ ${w.priceMin} đến ${w.priceMax} USD/m².</p>
          </div>

          <div class="market-index-card">
            <div class="mic-kicker">Hồ sơ khu vực · ${esc(w.name)}</div>
            <div class="mic-grid">
              <div class="mic-cell"><div class="mic-val">${w.count} <span>tòa</span></div><div class="mic-lbl">Nguồn cung thực tế tại ${esc(w.name)}</div></div>
              <div class="mic-cell"><div class="mic-val">${w.priceMin}–${w.priceMax} <span>USD</span></div><div class="mic-lbl">Giá trung vị ${w.priceMed} USD/m²/tháng</div></div>
              <div class="mic-cell"><div class="mic-val">${esc(parentDist.name)}</div><div class="mic-lbl">Khu vực Quận trực thuộc</div></div>
              <div class="mic-cell"><div class="mic-val">0${topStreets.length || 1} <span>trục</span></div><div class="mic-lbl">${esc(topStreets.slice(0, 3).join(" · ") || w.name)}</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="sec-white sec-compact">
      <div class="wrap">
        <div class="editorial-prose-lead">
          <div class="epl-label">Tổng quan tiểu khu 2026</div>
          <div>
            <p class="epl-text">
              ${esc(w.name)} tập trung ${w.count} tòa nhà văn phòng dọc các tuyến ${esc(topStreets.join(", ") || parentDist.name)}. Doanh nghiệp muốn mở rộng phạm vi đánh giá sang trọn ${parentDist.count} cao ốc toàn khu vực có thể tham chiếu bảng giá tổng hợp <a href="https://vietoffice.vn/${parentDist.slug}">văn phòng cho thuê ${esc(parentDist.name)}</a>, hoặc đối chiếu trực tiếp khối cao ốc chuẩn quốc tế tại <a href="https://vietoffice.vn/van-phong-hang-a.htm">văn phòng Hạng A TP.HCM</a>.
            </p>
          </div>
        </div>

        <div class="sec-hd" style="margin-bottom:18px;">
          <div>
            <span class="sec-kicker">01 · Giỏ hàng xác thực tại ${esc(w.name)}</span>
            <h2 class="sec-title" style="font-size:34px;">Danh sách ${w.count} tòa nhà tại ${esc(w.name)}</h2>
          </div>
          <div style="font-size:13px;color:var(--muted);">Khớp <strong id="listing-count-lbl" style="color:var(--obsidian);">${allBldgs.length}</strong> tòa nhà</div>
        </div>

        <div class="filter-ribbon js-filter-zone">
          <div class="filter-row">
            <div class="filter-pills">
              <button type="button" class="f-pill active" data-flt-street="ALL" onclick="setListFilter('street','ALL',this)">Tất cả trục đường</button>
              ${topStreets.map(st => `<button type="button" class="f-pill" data-flt-street="${esc(st)}" onclick="setListFilter('street','${esc(st)}',this)">${esc(st)}</button>`).join("")}
            </div>
            <div class="filter-selects">
              <select class="js-sel" aria-label="Lọc Hạng" onchange="setListFilter('grade',this.value)">
                <option value="ALL">Mọi Hạng</option>
                <option value="Hạng A">Hạng A</option>
                <option value="Hạng B">Hạng B</option>
                <option value="Hạng C">Hạng C</option>
                <option value="Trọn gói">Trọn gói</option>
                <option value="Nguyên căn">Nguyên căn</option>
              </select>
              <select class="js-sel" aria-label="Lọc mức giá" onchange="setListFilter('price',this.value)">
                <option value="ALL">Mọi mức giá</option>
                <option value="under18">Dưới 18 USD/m²</option>
                <option value="18to32">18 – 32 USD/m²</option>
                <option value="over32">Trên 32 USD/m²</option>
              </select>
              <button type="button" class="cmp-bar-trigger" onclick="openCompareModal()">So sánh (<span class="cmp-count-val">0</span>/4)</button>
            </div>
          </div>
        </div>

        <div class="portfolio-grid-3" id="active-listing-grid"></div>
        <div id="active-listing-pager"></div>
      </div>
    </section>

    <section class="sec-ivory sec-compact">
      <div class="wrap">
        <div class="sec-hd" style="margin-bottom:24px;">
          <div>
            <span class="sec-kicker">02 · Liên kết khu vực lân cận ${esc(parentDist.name)}</span>
            <h2 class="sec-title" style="font-size:32px;">Các Phường mới tiếp giáp ${esc(w.name)}</h2>
          </div>
          <a class="hub-editorial-link" href="https://vietoffice.vn/${parentDist.slug}">Trọn bộ ${parentDist.count} tòa ${esc(parentDist.name)} ${ICO_ARROW_UR}</a>
        </div>

        ${siblings.length ? `
        <div class="submarket-grid-3">
          ${siblings.map(sw => `
            <a class="sm-card" href="https://vietoffice.vn/${sw.slug}">
              <div>
                <div class="sm-top"><span class="sm-idx">TIẾP GIÁP · ${esc(sw.dist.toUpperCase())}</span>${ICO_ARROW_UR}</div>
                <h3 class="sm-name">${esc(sw.name)}</h3>
                <div class="sm-price">${sw.count} tòa · ${sw.priceMin} – ${sw.priceMax} USD/m²</div>
                <p class="sm-desc">${esc(getWardOldInfo(sw))}</p>
              </div>
              <div class="sm-foot"><span>${esc((sw.streets || []).slice(0, 2).join(" · "))}</span><strong>Trung vị ${sw.priceMed}$</strong></div>
            </a>`).join("")}
        </div>` : ""}

        <div style="margin-top:44px;">
          <div class="journal-grid-2">
            ${top2Arts.map(a => `
              <a class="jcard" href="https://vietoffice.vn/${a.slug}">
                <div class="jmedia"><img src="${thumbUrl(a.cover)}" alt="${esc(a.h1)}" width="420" height="270" loading="lazy" decoding="async"></div>
                <div class="jmeta"><span>${esc(a.cat)}</span></div>
                <h3 class="jtitle">${esc(a.h1)}</h3>
                <div class="jmore">Đọc chi tiết ${ICO_ARROW_R}</div>
              </a>`).join("")}
          </div>
        </div>
      </div>
    </section>`;
}


function renderPdp(b) {
  activePdpBldg = b;
  const parentDist = DIST_BY_NAME.get(bDist(b)) || DB.districts[0];
  const truc = streetOf(b);
  const parentWard = b.wardSlug ? WARD_BY_SLUG.get(b.wardSlug.toLowerCase()) : null;
  const gradeHubSlug = b.grade === "Hạng A" ? "van-phong-hang-a.htm" : (b.grade === "Hạng B" ? "van-phong-hang-b.htm" : (b.grade === "Nguyên căn" ? "toa-nha-nguyen-can.htm" : "van-phong-hang-c.htm"));
  const gradeHubLabel = b.grade === "Nguyên căn" ? "Tòa nhà Nguyên căn TP.HCM" : `Danh sách tòa nhà ${b.grade} TP.HCM`;

  const sameWard = parentWard ? getWardBuildings(parentWard).filter(x => x.id !== b.id) : [];
  const sameDist = (BLDGS_BY_DIST.get(b.dist) || []).filter(x => x.id !== b.id && !sameWard.some(sw => sw.id === x.id));
  const nearby = [...sameWard, ...sameDist].filter(lxDangChoThue).slice(0, 4);

  const gallery = (b.imgs && b.imgs.length ? b.imgs : [b.thumb]).map((src, i) => ({
    src: imgUrl(src),
    cap: i === 0 ? `Mặt đứng ${b.name}` : `Hình ảnh thực tế #${i + 1}`
  }));
  const galClass = gallery.length === 1 ? "is-single" : (gallery.length === 2 ? "is-double" : "");
  const sideThumbs = gallery.length >= 3 ? [gallery[1], gallery[2]] : (gallery.length === 2 ? [gallery[1]] : []);

  const defaultArea = (b.areaList && b.areaList.length) ? b.areaList[0] : 200;
  const areaPills = (b.areaList && b.areaList.length >= 2) ? b.areaList.slice(0, 4) : [100, 200, 300, 500];
  const structTxt = [b.floors ? `${b.floors} tầng cao` : "", b.basements ? `${b.basements} tầng hầm` : ""].filter(Boolean).join(" · ") || "Đang cập nhật";
  const giaChinh = b.isMonth ? `${fmtNum(b.monthNum)} USD / tháng` : (b.priceNum ? `${fmtNum(b.priceNum)} USD/m² / tháng` : esc(b.price));
  const vungKhu = [b.ward, b.dist].filter(Boolean).join(" · ");
  const nhanXe = (txt, num) => /bao gồm/i.test(String(txt || "")) ? "đã bao gồm" : (num > 0 ? `${fmtNum(num)} USD/xe` : "chưa có giá");
  const pqlGon = b.pqlNum > 0 ? `${fmtNum(b.pqlNum)} USD/m² / tháng` : esc(b.pql);
  const dtGon = b.areaList && b.areaList.length ? (b.areaList.length > 1 ? `${Math.min(...b.areaList)}–${Math.max(...b.areaList)} m²` : `${b.areaList[0]} m²`) : esc(b.areas).replace(/\s+,/g, ",").replace(/m2\b/g, "m²");

  return `<div class="lx-home lx-pdp">
    <section class="pdp-head-strip">
      <div class="wrap">
        <nav class="breadcrumb breadcrumb-light" aria-label="Breadcrumb">
          <a href="https://vietoffice.vn/">Trang chủ</a>
          <span>/</span>
          <a href="https://vietoffice.vn/${parentDist.slug}">${esc(parentDist.name)}</a>
          <span>/</span>
          ${parentWard
            ? `<a href="https://vietoffice.vn/${parentWard.slug}">${esc(parentWard.name)}</a>`
            : `<a href="https://vietoffice.vn/${gradeHubSlug}">${esc(b.grade)}</a>`}
          <span>/</span>
          <span>${esc(b.name)}</span>
        </nav>

        <div class="lx-pdp-hang">
          <div class="lx-pdp-dau">
            <span class="sec-kicker">${esc(b.grade)} · ${esc(vungKhu)}</span>
            <h1 class="pdp-h1" id="tpl4-h1">${esc(b.name)}</h1>
            <div class="pdp-addr-line">${ICO_PIN}<span>${esc(b.addr)}</span></div>
          </div>
          <button type="button" class="cmp-btn-primary lx-pdp-cta" onclick="document.getElementById('pdp-lead-box').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>document.getElementById('pdp-name-inp')?.focus({preventScroll:true}),500)">Đặt lịch xem riêng</button>
        </div>

        <dl class="lx-tom-tat">
          <div><dt>Diện tích chào thuê</dt><dd>${dtGon}</dd></div>
          <div><dt>Trạng thái</dt><dd>${esc(b.status)}</dd></div>
          <div><dt>Phí quản lý</dt><dd>${pqlGon}</dd></div>
          <div><dt>Giá chào thuê</dt><dd>${giaChinh}</dd></div>
        </dl>

        <div class="pdp-bento-gallery lx-gallery ${galClass}">
          <div class="pdp-main-frame">
            <img id="pdp-main-img" src="${gallery[0].src}" alt="${esc(b.name)} - ${esc(b.addr)}" width="760" height="475">
            <span class="pdp-thumb-cap" id="pdp-main-cap">${esc(gallery[0].cap)}</span>
          </div>
          ${sideThumbs.length ? `
          <div class="pdp-side-stack js-filter-zone">
            ${sideThumbs.map((g, i) => `
              <button type="button" class="pdp-thumb-card" onclick="setPdpImg(${i + 1})" aria-label="Xem ${esc(g.cap)}">
                <img src="${g.src}" alt="${esc(g.cap)}" width="380" height="230">
              </button>`).join("")}
          </div>` : ""}
        </div>
        ${gallery.length > 1 ? `
        <div class="pdp-thumb-bar lx-thumb-bar js-filter-zone">
          ${gallery.map((g, i) => `<button type="button" class="pdp-mini-btn${i === 0 ? " active" : ""}" data-pdp-idx="${i}" onclick="setPdpImg(${i})" aria-label="Xem ${esc(g.cap)}"><img src="${g.src}" alt="" width="96" height="64" loading="lazy" decoding="async"></button>`).join("")}
        </div>` : ""}
      </div>
    </section>

    <section class="lx-khoi lx-nen-nga lx-pdp-than">
      <div class="wrap">
        <div class="pdp-dossier-grid">
          <div>
            <div class="dossier-block">
              <span class="sec-kicker">Về tòa nhà</span>
              <h2 class="dossier-h2">${esc(b.name)} — ${esc(b.addr)}</h2>
              <p class="lx-mo-ta">${esc((b.desc && clipCau(b.desc, 4000)) || `${b.name} tọa lạc tại ${b.addr}, thuộc phân khúc ${b.grade} với kết cấu ${structTxt}, đáp ứng tiêu chuẩn vận hành chuyên nghiệp cho doanh nghiệp tại ${b.dist}.`)}</p>
            </div>

            ${b.areaList && b.areaList.length ? `
            <div class="dossier-block">
              <span class="sec-kicker">Diện tích</span>
              <h2 class="dossier-h2">Diện tích đang chào thuê</h2>
              <div class="data-table-wrap">
                <table class="floor-ledger">
                  <thead><tr><th scope="col">Diện tích</th><th scope="col">Ước tính nhân sự</th><th scope="col">Trạng thái</th><th scope="col"><span class="lx-an">Tính chi phí</span></th></tr></thead>
                  <tbody>
                    ${b.areaList.map(ar => `
                      <tr>
                        <td><strong>${ar} m²</strong></td>
                        <td>Khoảng ${Math.max(5, Math.round(ar / 10))}–${Math.max(8, Math.round(ar / 7))} người</td>
                        <td><span class="floor-status">${esc(b.status)}</span></td>
                        <td class="js-filter-zone"><button type="button" class="floor-calc-btn" onclick="jumpTcoArea(${ar})">Tính chi phí</button></td>
                      </tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </div>` : ""}

            <div class="dossier-block">
              <span class="sec-kicker">Thông số</span>
              <h2 class="dossier-h2">Thông số vận hành &amp; điều khoản thuê</h2>
              ${[
                { ten: "Tòa nhà", muc: [
                  ["Hạng tòa nhà", b.grade], ["Hướng tòa nhà", b.dir], ["Quy mô", structTxt],
                  ["Sàn điển hình", b.floorArea], ["Tổng diện tích", b.totalArea], ["Chủ đầu tư", b.investor]
                ] },
                { ten: "Chi phí & điều khoản", muc: [
                  ["Giá thuê niêm yết", b.price], ["Phí quản lý", b.pql], ["Đặt cọc", b.deposit], ["Thanh toán", b.payment],
                  ["Phí gửi xe máy", b.moto], ["Phí gửi ô tô", b.car], ["Điện lạnh", b.ac], ["Ngoài giờ", b.ot]
                ] }
              ].map(nhom => {
                const co = nhom.muc.filter(([, v]) => lxCoGiaTri(v) && v !== "Đang cập nhật");
                return co.length ? `
              <div class="lx-ts-nhom">
                <h3 class="lx-ts-tieu">${nhom.ten}</h3>
                <dl class="pdp-specs-grid lx-thong-so">
                  ${co.map(([k, v]) => `<div class="pdp-spec-cell"><dt class="pdp-spec-lbl">${k}</dt><dd class="pdp-spec-val">${esc(lxGonDt(String(v)).replace(/USD\/m²\/tháng/g, "USD/m² / tháng"))}</dd></div>`).join("")}
                </dl>
              </div>` : "";
              }).join("")}
            </div>

            <div class="dossier-block" id="pdp-tco-section">
              <div class="tco-box js-filter-zone">
                <span class="sec-kicker">Tổng chi phí</span>
                <h2 class="dossier-h2">Dự toán tổng chi phí thuê hằng tháng</h2>
                <p class="lx-tco-dan">Tính theo đơn giá thật của ${esc(b.name)}: ${esc(b.price)}, phí quản lý ${esc(b.pql)}, VAT 10% và phí gửi xe.</p>

                <div class="tco-grid">
                  <div class="lx-tco-nhap">
                    ${!b.isMonth ? `
                    <div>
                      <div class="lx-tco-nhan" id="lx-tco-nhanh">Chọn nhanh diện tích</div>
                      <div class="lx-tco-chip" role="group" aria-labelledby="lx-tco-nhanh">
                        ${areaPills.map((ar, i) => `<button type="button" class="f-pill${i === 0 ? " active" : ""}" data-tco-area="${ar}" onclick="setTcoArea(${ar},this)">${ar} m²</button>`).join("")}
                      </div>
                    </div>` : ""}
                    <div class="lx-tco-o">
                      <div>
                        <label class="lx-tco-nhan" for="tco-area-inp">${b.isMonth ? "Số gói / tòa" : "Diện tích (m²)"}</label>
                        <input class="js-inp" id="tco-area-inp" type="number" min="${b.isMonth ? 1 : 20}" max="5000" value="${b.isMonth ? 1 : defaultArea}" oninput="recalcTco()">
                      </div>
                      <div>
                        <label class="lx-tco-nhan" for="tco-bikes-inp">Xe máy (${nhanXe(b.moto, b.motoNum)})</label>
                        <input class="js-inp" id="tco-bikes-inp" type="number" min="0" max="500" value="${Math.max(5, Math.round(defaultArea / 12))}" oninput="recalcTco()">
                      </div>
                      <div>
                        <label class="lx-tco-nhan" for="tco-cars-inp">Ô tô (${nhanXe(b.car, b.carNum)})</label>
                        <input class="js-inp" id="tco-cars-inp" type="number" min="0" max="50" value="2" oninput="recalcTco()">
                      </div>
                    </div>
                    <p class="lx-tco-ghi">Chưa gồm điện tiêu thụ thực tế và phí ngoài giờ. Bảng so sánh gửi quý khách có đủ các khoản này.</p>
                  </div>

                  <div class="tco-result-card">
                    <div class="lx-tco-nhan lx-tco-nhan-toi">Cơ cấu chi phí / tháng</div>
                    <div class="tco-bar-stack" aria-hidden="true">
                      <div class="tco-seg-rent" id="tco-bar-rent" style="width:74%;"></div>
                      <div class="tco-seg-pql" id="tco-bar-pql" style="width:14%;"></div>
                      <div class="tco-seg-vat" id="tco-bar-vat" style="width:9%;"></div>
                      <div class="tco-seg-park" id="tco-bar-park" style="width:3%;"></div>
                    </div>
                    <div class="tco-row"><span>Tiền thuê net (<span id="tco-out-area">${defaultArea}</span>)</span><strong id="tco-out-rent">—</strong></div>
                    <div class="tco-row"><span>Phí quản lý (${esc(b.pql)})</span><strong id="tco-out-pql">—</strong></div>
                    <div class="tco-row"><span>Thuế VAT 10%</span><strong id="tco-out-vat">—</strong></div>
                    <div class="tco-row"><span>Tiền thuê + PQL + VAT</span><strong id="tco-out-base-vat">—</strong></div>
                    <div class="tco-row"><span>Gửi xe (<span id="tco-out-park-lbl"></span>)</span><strong id="tco-out-park">—</strong></div>
                    <div class="tco-total-val" id="tco-out-grand">—</div>
                    <div class="lx-tco-vnd" id="tco-out-vnd"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="pdp_hub_links">
              <div class="pdp-hub-hd">Khám phá thêm khu vực &amp; phân khúc tương đương</div>
              <div class="hub-links-row">
                <a class="hub-editorial-link" href="https://vietoffice.vn/${parentDist.slug}">Văn phòng cho thuê ${esc(parentDist.name)} (${parentDist.count} tòa) ${ICO_ARROW_UR}</a>
                <a class="hub-editorial-link" href="https://vietoffice.vn/${gradeHubSlug}">${esc(gradeHubLabel)} ${ICO_ARROW_UR}</a>
                ${parentWard
                  ? `<a class="hub-editorial-link" href="https://vietoffice.vn/${parentWard.slug}">Văn phòng ${esc(parentWard.name)} (${parentWard.count} tòa) ${ICO_ARROW_UR}</a>`
                  : `<a class="hub-editorial-link" href="https://vietoffice.vn/van-phong-cho-thue-hcm.htm">Toàn bộ ${fmtNum(DB.stats.totalBuildings)} tòa TP.HCM ${ICO_ARROW_UR}</a>`}
                ${truc ? `<a class="hub-editorial-link" href="https://vietoffice.vn/${truc.slug}">Văn phòng đường ${esc(truc.name)} (${truc.count} tòa) ${ICO_ARROW_UR}</a>` : ""}
              </div>
            </div>
          </div>

          <aside class="pdp-sticky-card" id="pdp-lead-box">
            <div class="psc-top">
              <div class="lx-psc-nhan">Xem riêng tòa nhà này</div>
              <div class="psc-price">Một chuyên viên khu vực đi cùng quý khách.</div>
              <div class="lx-psc-phu">Giá chào ${giaChinh} · phí quản lý ${pqlGon}</div>
            </div>
            <div class="psc-body">
              <form class="js-filter-zone lx-psc-form" novalidate onsubmit="return submitLead(event,'pdp')">
                <div class="lx-truong"><label for="pdp-name-inp">Họ tên hoặc doanh nghiệp *</label><input class="js-inp" id="pdp-name-inp" type="text" placeholder="Người phụ trách · Tên doanh nghiệp" autocomplete="name" required></div>
                <div class="lx-truong"><label for="pdp-phone-inp">Số điện thoại hoặc Zalo *</label><input class="js-inp" id="pdp-phone-inp" type="tel" placeholder="Số Zalo hoặc di động nhận hồ sơ" autocomplete="tel" required></div>
                <div class="lx-truong"><label for="pdp-need-inp">Nhu cầu</label><input class="js-inp" id="pdp-need-inp" type="text" value="Xem riêng, khoảng ${defaultArea} m²"></div>
                <button type="submit" class="cmp-btn-primary">Đặt lịch xem riêng</button>
                <div id="form-confirm-pdp" class="lead-msg" style="display:none;">Đã nhận lịch khảo sát ${esc(b.name)}. Chuyên viên gọi xác nhận trong 15 phút giờ làm việc.</div>
                <p class="lead-privacy">Bên thuê không trả phí tư vấn. Thông tin chỉ dùng để VietOffice liên hệ quý khách.</p>
              </form>
              <button type="button" class="cmp-btn-ghost lx-psc-so-sanh" data-cmp-id="${b.id}" onclick="toggleCompare(${b.id})" aria-label="Thêm ${esc(b.name)} vào so sánh">${ICO_CMP}</button>
              <div class="psc-advisor">
                <img src="https://vietoffice.vn/@cms/tro_ly/co_gai.webp" alt="Chuyên viên tư vấn VietOffice" width="44" height="44">
                <div>
                  <div class="lx-psc-ten">Đội tư vấn ${esc(b.grade)} · ${esc(b.dist)}</div>
                  <div class="lx-psc-lien-he">Hotline <a href="tel:0905220055">0905 220 055</a> · phản hồi trong 15 phút giờ làm việc</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="lx-khoi lx-nen-giay">
      <div class="wrap">
        <div class="sec-hd">
          <div>
            <span class="sec-kicker">Cùng khu vực</span>
            <h2 class="sec-title">4 tòa nhà lân cận ${esc(b.name)}</h2>
          </div>
          <a class="hub-editorial-link" href="https://vietoffice.vn/khong-nen-bo-quachi-phi-an-khi-tim-noi-cho-thue-van-phong-bv102.htm">Đọc lưu ý 6 chi phí ẩn khi thuê văn phòng ${ICO_ARROW_UR}</a>
        </div>
        <div class="portfolio-grid-4">
          ${nearby.map(nb => cardHtml(nb, true)).join("")}
        </div>
      </div>
    </section>
  </div>`;
}


function renderArticle(a) {
  const isWard2026 = a.slug === "danh-sach-cac-phuong-sap-nhap-tai-tp-hcm-moi-nhat-2026.htm";
  const related = DB.articles.filter(x => x.slug !== a.slug).slice(0, 3);
  const coverUrl = imgUrl(a.cover || DB.company.hero);

  return `
    <section class="research-hero">
      <div class="wrap">
        <nav class="breadcrumb breadcrumb-light" aria-label="Breadcrumb">
          <a href="https://vietoffice.vn/">Trang chủ</a>
          <span>/</span>
          <a href="https://vietoffice.vn/tin-tuc.htm">Cẩm nang &amp; Nghiên cứu thị trường</a>
          <span>/</span>
          <span>${esc(a.cat)}</span>
        </nav>

        <div class="res-hero-grid">
          <div>
            <span class="sec-kicker">${esc(a.cat)} · BÁO CÁO CHUYÊN ĐỀ VIETOFFICE</span>
            <h1 class="res-h1" id="tpl5-h1">${esc(a.h1)}</h1>
            <p style="font-size:15.5px;color:var(--slate);line-height:1.72;">${esc(clip(a.excerpt))}</p>
            <div class="res-meta-bar">
              <span>Phòng Nghiên cứu Thị trường VietOffice</span>
              <span>·</span>
              <span>Cập nhật: Tháng 11/2026</span>
              <span>·</span>
              <span>Thời gian đọc: ${a.readMin} phút</span>
            </div>
          </div>
          <div class="res-cover">
            <img src="${coverUrl}" alt="${esc(a.h1)}" width="540" height="340">
          </div>
        </div>
      </div>
    </section>

    <section class="sec-ivory sec-compact">
      <div class="wrap">
        <div class="guide-layout">
          <article class="guide-article">
            ${isWard2026 ? `
              <p>Việc sắp xếp lại địa giới hành chính cấp Phường từ giai đoạn 2025–2026 tác động trực tiếp tới hồ sơ đăng ký trụ sở, hóa đơn điện tử và công tác định vị cao ốc văn phòng. Doanh nghiệp đang lên kế hoạch tìm <a href="https://vietoffice.vn/van-phong-cho-thue-hcm.htm">văn phòng cho thuê TP.HCM</a> nên rà soát song song bảng giá theo địa giới mới tại hai khu vực tập trung nguồn cung lớn nhất là <a href="https://vietoffice.vn/van-phong-cho-thue-quan-1.htm">văn phòng cho thuê Quận 1</a> (${DIST_BY_NAME.get("Quận 1")?.count || 294} tòa) và <a href="https://vietoffice.vn/van-phong-cho-thue-quan-3.htm">văn phòng cho thuê Quận 3</a> (${DIST_BY_NAME.get("Quận 3")?.count || 172} tòa).</p>

              <h2>1. Công cụ tra cứu Phường cũ sang ${DB.wards.length} Phường mới 2026</h2>
              <p>Nhập tên phường cũ (ví dụ: <em>Bến Nghé, Đa Kao, Võ Thị Sáu, Thảo Điền</em>) hoặc chọn Quận để mở trực tiếp giỏ hàng tòa nhà tại Phường mới tương ứng.</p>
              <div class="ward-js-explorer js-filter-zone" style="margin-top:14px;padding-top:16px;border-top:1px solid var(--hairline);">
                <div class="ward-js-controls">
                  <input class="js-inp" id="guide-ward-lookup-inp" type="text" placeholder="Gõ tên phường cũ (VD: Bến Nghé, Đa Kao, Võ Thị Sáu)..." oninput="renderWardExplorer('guide')">
                  <select class="js-sel" id="guide-ward-lookup-dist" aria-label="Chọn Quận trong cẩm nang" onchange="renderWardExplorer('guide')">
                    <option value="">Tất cả Quận</option>
                    ${DB.districts.filter(d => d.wardSlugs.length > 0).map(d => `<option value="${esc(d.name)}">${esc(d.name)}</option>`).join("")}
                  </select>
                  <button type="button" class="js-btn" onclick="document.getElementById('guide-ward-lookup-inp').value='Bến Nghé';renderWardExplorer('guide');">Tra: Bến Nghé</button>
                </div>
                <div class="ward-js-results" id="guide-ward-lookup-res"></div>
              </div>

              <h2>2. Bảng đối chiếu 5 Quận lõi và 10 Phường mới trọng điểm</h2>
              <p>Theo văn bản chính thức công bố tại <a href="https://chinhphu.vn" target="_blank" rel="noopener noreferrer">Cổng Thông tin Điện tử Chính phủ (Nghị quyết 1685/NQ-UBTVQH15)</a>, bảng dưới đây tổng hợp 5 Quận có mật độ cao ốc văn phòng cao nhất trên hệ thống VietOffice:</p>
              <div class="data-table-wrap">
                <table class="vo-table">
                  <thead><tr><th>Quận trung tâm</th><th>Phường mới 2026 trọng điểm</th><th>Hợp nhất từ các phường cũ</th></tr></thead>
                  <tbody>
                    <tr>
                      <td><a href="https://vietoffice.vn/van-phong-cho-thue-quan-1.htm">Quận 1 (${DIST_BY_NAME.get("Quận 1")?.count} tòa)</a></td>
                      <td><a href="https://vietoffice.vn/van-phong-cho-thue-phuong-sai-gon.htm">Phường Sài Gòn</a> · <a href="https://vietoffice.vn/van-phong-cho-thue-phuong-ben-thanh.htm">Phường Bến Thành</a> · <a href="https://vietoffice.vn/van-phong-cho-thue-phuong-tan-dinh.htm">Phường Tân Định</a></td>
                      <td>Bến Nghé, Bến Thành, Phạm Ngũ Lão, Tân Định, Đa Kao, Nguyễn Thái Bình</td>
                    </tr>
                    <tr>
                      <td><a href="https://vietoffice.vn/van-phong-cho-thue-quan-3.htm">Quận 3 (${DIST_BY_NAME.get("Quận 3")?.count} tòa)</a></td>
                      <td><a href="https://vietoffice.vn/van-phong-cho-thue-phuong-xuan-hoa.htm">Phường Xuân Hòa</a> · <a href="https://vietoffice.vn/van-phong-cho-thue-phuong-nhieu-loc.htm">Phường Nhiêu Lộc</a></td>
                      <td>Võ Thị Sáu (P.6, P.7, P.8), P.4, P.9, P.11, P.12, P.14</td>
                    </tr>
                    <tr>
                      <td><a href="https://vietoffice.vn/van-phong-cho-thue-quan-binh-thanh.htm">Bình Thạnh (${DIST_BY_NAME.get("Bình Thạnh")?.count} tòa)</a></td>
                      <td><a href="https://vietoffice.vn/van-phong-cho-thue-phuong-gia-dinh.htm">Phường Gia Định</a> · <a href="https://vietoffice.vn/van-phong-cho-thue-phuong-thanh-my-tay.htm">Phường Thạnh Mỹ Tây</a></td>
                      <td>P.1, P.2, P.7, P.17 và cụm P.19, P.22, P.25</td>
                    </tr>
                    <tr>
                      <td><a href="https://vietoffice.vn/van-phong-cho-thue-quan-phu-nhuan.htm">Phú Nhuận (${DIST_BY_NAME.get("Phú Nhuận")?.count} tòa)</a></td>
                      <td><a href="https://vietoffice.vn/van-phong-cho-thue-phuong-duc-nhuan.htm">Phường Đức Nhuận</a></td>
                      <td>P.4, P.5, P.9 dọc trục Hoàng Văn Thụ – Nguyễn Văn Trỗi</td>
                    </tr>
                    <tr>
                      <td><a href="https://vietoffice.vn/van-phong-cho-thue-quan-2.htm">Quận 2 · Thủ Thiêm (${DIST_BY_NAME.get("Quận 2")?.count} tòa)</a></td>
                      <td><a href="https://vietoffice.vn/van-phong-cho-thue-phuong-an-khanh.htm">Phường An Khánh</a> · <a href="https://vietoffice.vn/van-phong-cho-thue-phuong-binh-trung.htm">Phường Bình Trưng</a></td>
                      <td>Thủ Thiêm, An Lợi Đông, Thảo Điền, An Phú, Bình Trưng Đông/Tây</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>3. Quy trình 4 bước cập nhật địa chỉ trụ sở cho doanh nghiệp</h2>
              <div class="checklist-4">
                <div class="cl-card"><div class="cl-step">BƯỚC 01</div><div class="cl-title">Xác nhận địa danh 2 lớp</div><div class="cl-desc">Ghi song song tên Phường mới 2026 và khu vực Quận cũ trên phụ lục hợp đồng bàn giao mặt bằng.</div></div>
                <div class="cl-card"><div class="cl-step">BƯỚC 02</div><div class="cl-title">Cập nhật Giấy CNĐKDN</div><div class="cl-desc">Nộp thông báo cập nhật địa giới hành chính qua Cổng đăng ký kinh doanh (miễn lệ phí nhà nước).</div></div>
                <div class="cl-card"><div class="cl-step">BƯỚC 03</div><div class="cl-title">Đồng bộ Hóa đơn điện tử</div><div class="cl-desc">Gửi mẫu 01/ĐKTĐ-HĐĐT tới cơ quan thuế để cập nhật địa chỉ trụ sở mới trên hóa đơn phát hành.</div></div>
                <div class="cl-card"><div class="cl-step">BƯỚC 04</div><div class="cl-title">Cập nhật Ngân hàng &amp; Bảo hiểm</div><div class="cl-desc">Thông báo thay đổi địa chỉ hành chính cho ngân hàng giao dịch, chữ ký số và bảng hiệu công ty.</div></div>
              </div>

              <div class="vo-full-article-toggle">
                <details class="vo-full-article-details">
                  <summary><span>Xem nguyên văn toàn bộ bảng tra cứu 168 đơn vị hành chính (dữ liệu gốc VietOffice)</span><span>+</span></summary>
                  <div class="vo-rich-body">${a.html}</div>
                </details>
              </div>
            ` : `
              <div class="vo-rich-body">${a.html}</div>
            `}
          </article>

          <aside class="guide-sidebar-card">
            <span class="sec-kicker">Tư vấn mặt bằng &amp; pháp lý</span>
            <h3 style="font-family:var(--font-display);font-size:25px;color:var(--obsidian);line-height:1.2;margin-bottom:8px;">Cần đối chiếu danh sách tòa nhà theo tiêu chí thực tế?</h3>
            <p style="font-size:13.2px;color:var(--muted);margin-bottom:16px;">Chuyên viên VietOffice gửi ngay báo giá 5 cao ốc phù hợp nhất trong 15 phút.</p>
            <form class="js-filter-zone" style="display:flex;flex-direction:column;gap:9px;" novalidate onsubmit="return submitLead(event,'guide')">
              <input class="js-inp" type="text" placeholder="Họ tên / Doanh nghiệp *" required>
              <input class="js-inp" type="tel" placeholder="Số điện thoại / Zalo *" required>
              <input class="js-inp" type="text" placeholder="Khu vực cần tìm (VD: Phường Sài Gòn, 150m²)">
              <button type="submit" class="cmp-btn-primary" style="width:100%;height:42px;">Nhận báo giá 5 tòa phù hợp</button>
              <div id="form-confirm-guide" class="lead-msg" style="display:none;">Đã nhận yêu cầu — VietOffice sẽ gửi bảng đối chiếu trong 15 phút.</div>
            <p class="lead-privacy">Thông tin chỉ dùng để VietOffice liên hệ tư vấn cho bạn.</p>
            </form>
            <hr style="border:none;border-top:1px solid var(--hairline);margin:22px 0;">
            <div style="font-family:var(--font-mono);font-size:10.8px;text-transform:uppercase;letter-spacing:0.12em;color:var(--gold);margin-bottom:12px;">Nghiên cứu liên quan</div>
            <div style="display:flex;flex-direction:column;gap:14px;">
              ${related.slice(0, 2).map(ra => `<a href="https://vietoffice.vn/${ra.slug}" style="font-size:13.5px;font-weight:600;color:var(--obsidian);line-height:1.48;">${esc(ra.h1)} ${ICO_ARROW_R}</a>`).join("")}
            </div>
          </aside>
        </div>
      </div>
    </section>`;
}


function renderJournalArchive() {
  return `
    <section class="research-hero">
      <div class="wrap">
        <nav class="breadcrumb breadcrumb-light" aria-label="Breadcrumb">
          <a href="https://vietoffice.vn/">Trang chủ</a><span>/</span><span>Cẩm nang &amp; Tin tức thị trường</span>
        </nav>
        <span class="sec-kicker">Phòng Nghiên cứu Thị trường VietOffice</span>
        <h1 class="res-h1">Cẩm Nang Thuê Văn Phòng &amp; Địa Giới Mới TP.HCM 2026</h1>
        <p style="font-size:15.5px;color:var(--slate);max-width:720px;line-height:1.72;">Tổng hợp ${DB.articles.length} báo cáo chuyên đề, hướng dẫn pháp lý sáp nhập Phường mới 2026, phân tích chi phí ẩn và kinh nghiệm đàm phán hợp đồng thuê thực chiến.</p>
      </div>
    </section>
    <section class="sec-ivory sec-compact">
      <div class="wrap">
        <div class="journal-grid-3">
          ${DB.articles.map(a => `
            <a class="jcard" href="https://vietoffice.vn/${a.slug}">
              <div class="jmedia"><img src="${thumbUrl(a.cover || DB.company.hero)}" alt="${esc(a.h1)}" width="420" height="270" loading="lazy" decoding="async"></div>
              <div class="jmeta"><span>${esc(a.cat)}</span><span>·</span><span>${a.readMin} PHÚT</span></div>
              <h2 class="jtitle">${esc(a.h1)}</h2>
              <p class="jexc">${esc(clip(a.excerpt))}</p>
              <div class="jmore">Đọc bài đầy đủ ${ICO_ARROW_R}</div>
            </a>`).join("")}
        </div>
      </div>
    </section>`;
}

function renderServicePage(slug) {
  const svc = DB.services[slug] || {};
  const seg = SEG_BY_SLUG.get(slug);
  const title = (svc.h1 || (seg && seg.name) || slug);
  const bodyHtml = svc.html || (
    slug === "lien-he.htm"
      ? `<h2>Văn phòng đại diện VietOffice TP.HCM</h2><p><strong>${DB.company.name}</strong> (MST: ${DB.company.mst}) — Đơn vị đại diện khách thuê văn phòng chuyên nghiệp tại TP. Hồ Chí Minh từ năm 2012.</p><ul><li><strong>Địa chỉ trụ sở:</strong> ${DB.company.address}</li><li><strong>Hotline Tiếng Việt:</strong> ${DB.company.hotlineVi}</li><li><strong>Hotline English:</strong> ${DB.company.hotlineEn}</li><li><strong>Điện thoại bàn:</strong> ${DB.company.tel}</li><li><strong>Email:</strong> ${DB.company.email} · Giờ làm việc: ${DB.company.hours}</li></ul>`
      : `<h2>Dịch vụ ${esc(title)} tại TP.HCM</h2><p>VietOffice cung cấp giải pháp tư vấn mặt bằng, kho bãi &amp; nhà xưởng tiêu chuẩn tại TP.HCM và các khu công nghiệp lân cận (Bình Dương, Long An, Đồng Nai). Liên hệ trực tiếp chuyên viên phụ trách để nhận danh sách mặt bằng trống mới nhất.</p>`
  );

  const contactCard = slug === "lien-he.htm" ? contactCardHtml() : "";

  return `
    <section class="research-hero">
      <div class="wrap">
        <nav class="breadcrumb breadcrumb-light" aria-label="Breadcrumb">
          <a href="https://vietoffice.vn/">Trang chủ</a><span>/</span><span>${esc(title)}</span>
        </nav>
        <span class="sec-kicker">Giải pháp doanh nghiệp · VietOffice TP.HCM</span>
        <h1 class="res-h1">${esc(title)}</h1>
        <p style="font-size:15.5px;color:var(--slate);max-width:760px;line-height:1.72;">${esc(clip(svc.intro, 420) || (seg && seg.kicker) || "Dịch vụ tư vấn và đại diện khách thuê minh bạch 100%, miễn phí khảo sát và hỗ trợ pháp lý trọn gói.")}</p>
      </div>
    </section>
    <section class="sec-ivory sec-compact">
      <div class="wrap">
        <div class="guide-layout">
          <article class="guide-article">
            ${contactCard}<div class="vo-rich-body">${bodyHtml}</div>
          </article>
          <aside class="guide-sidebar-card">
            <span class="sec-kicker">${slug === "ky-gui.htm" ? "Ký gửi tòa nhà / mặt bằng" : "Đăng ký tư vấn nhanh"}</span>
            <h2 style="font-family:var(--font-display);font-size:25px;color:var(--obsidian);margin-bottom:10px;">${slug === "ky-gui.htm" ? "Gửi thông tin mặt bằng cho thuê" : (["lien-he.htm", "gioi-thieu.htm"].includes(slug) ? "Gửi yêu cầu tư vấn" : `Nhận báo giá ${esc(title)}`)}</h2>
            <form class="js-filter-zone" style="display:flex;flex-direction:column;gap:9px;" novalidate onsubmit="return submitLead(event,'svc')">
              <input class="js-inp" type="text" placeholder="Họ tên / Doanh nghiệp *" required>
              <input class="js-inp" type="tel" placeholder="Số điện thoại / Zalo *" required>
              <input class="js-inp" type="text" placeholder="${slug === "ky-gui.htm" ? "Địa chỉ tòa nhà & diện tích ký gửi" : "Nhu cầu (Quận, diện tích, ngân sách)"}">
              <button type="submit" class="cmp-btn-primary" style="width:100%;height:42px;">${slug === "ky-gui.htm" ? "Gửi thông tin ký gửi" : "Nhận tư vấn trong 15 phút"}</button>
              <div id="form-confirm-svc" class="lead-msg" style="display:none;">Đã tiếp nhận thông tin — Chuyên viên VietOffice sẽ liên hệ trực tiếp trong 15 phút.</div>
            <p class="lead-privacy">Thông tin chỉ dùng để VietOffice liên hệ tư vấn cho bạn.</p>
            </form>
          </aside>
        </div>
      </div>
    </section>`;
}


function getActiveRawList() {
  if (currentRoute.type === "district") return getDistrictBuildings(DIST_BY_SLUG.get(currentRoute.slug));
  if (currentRoute.type === "segment") return getSegmentBuildings(SEG_BY_SLUG.get(currentRoute.slug));
  if (currentRoute.type === "ward") return getWardBuildings(WARD_BY_SLUG.get(currentRoute.slug));
  if (currentRoute.type === "street") return getStreetBuildings(STREET_BY_SLUG.get(currentRoute.slug));
  return [];
}

function applyListFilters(rawList) {
  let list = rawList.slice();
  if (listState.dist !== "ALL") list = list.filter(b => b.dist === listState.dist);
  if (listState.street !== "ALL") list = list.filter(b => b.street === listState.street);
  if (listState.grade !== "ALL") list = list.filter(b => b.grade === listState.grade || b.segs.includes(listState.grade));
  if (listState.dir !== "ALL") list = list.filter(b => b.dir === listState.dir);
  if (listState.price === "under18") list = list.filter(b => !b.isMonth && b.priceNum > 0 && b.priceNum < 18);
  if (listState.price === "18to32") list = list.filter(b => !b.isMonth && b.priceNum >= 18 && b.priceNum <= 32);
  if (listState.price === "over32") list = list.filter(b => !b.isMonth && b.priceNum > 32);
  if (listState.q) {
    const nq = normalizeVi(listState.q);
    list = list.filter(b => normalizeVi(`${b.name} ${b.addr} ${b.street} ${b.ward} ${b.dist}`).includes(nq));
  }
  if (!listState.sort || listState.sort === "default") {
    const diem = x => (lxDangChoThue(x) ? 4 : 0) + ((x.isMonth ? x.monthNum > 0 : x.priceNum > 0) ? 2 : 0) + ((x.imgs || []).length ? 1 : 0);
    list = list.map((x, i) => [x, i]).sort((m, n) => diem(n[0]) - diem(m[0]) || m[1] - n[1]).map(m => m[0]);
  }
  if (listState.sort === "asc") list.sort((a, b) => (a.isMonth ? a.monthNum : a.priceNum || 999) - (b.isMonth ? b.monthNum : b.priceNum || 999));
  if (listState.sort === "desc") list.sort((a, b) => (b.isMonth ? b.monthNum : b.priceNum) - (a.isMonth ? a.monthNum : a.priceNum));
  return list;
}

function renderActiveListing() {
  const grid = document.getElementById("active-listing-grid");
  const pager = document.getElementById("active-listing-pager");
  const lbl = document.getElementById("listing-count-lbl");
  if (!grid) return;

  const filtered = applyListFilters(getActiveRawList());
  if (lbl) lbl.textContent = fmtNum(filtered.length);

  const pageSize = currentRoute.type === "ward" ? 9 : 12;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  if (listState.page > totalPages) listState.page = totalPages;
  const start = (listState.page - 1) * pageSize;
  const slice = filtered.slice(start, start + pageSize);

  const ssrQuota = listState.page === 1 ? (currentRoute.type === "ward" ? 6 : 8) : 0;
  grid.innerHTML = slice.length
    ? slice.map((b, idx) => cardHtml(b, idx < ssrQuota)).join("")
    : '<p style="grid-column:1/-1;color:var(--muted);padding:24px 0;">Không có tòa nhà nào khớp tổ hợp lọc hiện tại — thử nới rộng mức giá hoặc chọn lại hạng tòa nhà.</p>';

  if (pager) {
    if (totalPages <= 1) {
      pager.innerHTML = "";
    } else {
      const pBtns = [];
      const minP = Math.max(1, listState.page - 2);
      const maxP = Math.min(totalPages, listState.page + 2);
      pBtns.push(`<button type="button" class="vo-pg-btn" ${listState.page === 1 ? "disabled" : ""} onclick="goListPage(${listState.page - 1})">← Trước</button>`);
      if (minP > 1) pBtns.push(`<button type="button" class="vo-pg-btn" onclick="goListPage(1)">1</button>`);
      if (minP > 2) pBtns.push(`<span style="color:var(--muted);padding:0 4px;">…</span>`);
      for (let p = minP; p <= maxP; p++) {
        pBtns.push(`<button type="button" class="vo-pg-btn${p === listState.page ? " active" : ""}" onclick="goListPage(${p})">${p}</button>`);
      }
      if (maxP < totalPages - 1) pBtns.push(`<span style="color:var(--muted);padding:0 4px;">…</span>`);
      if (maxP < totalPages) pBtns.push(`<button type="button" class="vo-pg-btn" onclick="goListPage(${totalPages})">${totalPages}</button>`);
      pBtns.push(`<button type="button" class="vo-pg-btn" ${listState.page === totalPages ? "disabled" : ""} onclick="goListPage(${listState.page + 1})">Sau →</button>`);
      pager.innerHTML = `<div class="vo-pager js-filter-zone"><div class="vo-pager-info">Trang ${listState.page} / ${totalPages} · Hiển thị ${start + 1}–${Math.min(filtered.length, start + slice.length)} trong ${fmtNum(filtered.length)} tòa nhà</div><div class="vo-pager-btns">${pBtns.join("")}</div></div>`;
    }
  }
  syncCompareUI();
  refreshTelemetry();
}

function setListFilter(field, val, btn) {
  listState[field] = val;
  listState.page = 1;
  if (btn) {
    const attr = field === "price" ? "data-flt-price" : (field === "dist" ? "data-flt-dist" : (field === "street" ? "data-flt-street" : (field === "grade" ? "data-flt-grade" : "")));
    if (attr) document.querySelectorAll(`[${attr}]`).forEach(b => b.classList.toggle("active", b === btn));
  }
  renderActiveListing();
}

function goListPage(p) {
  listState.page = p;
  renderActiveListing();
  const grid = document.getElementById("active-listing-grid");
  if (grid) grid.scrollIntoView({ behavior: "smooth", block: "start" });
}




const SITE = "https://vietoffice.vn/";
const ORG_LD = {
  "@type": "RealEstateAgent",
  "@id": SITE + "#organization",
  "name": "VietOffice",
  "legalName": DB.company.name,
  "url": SITE,
  "logo": imgUrl(DB.company.logo),
  "image": imgUrl(DB.company.hero),
  "telephone": "+84-905-220-055",
  "email": DB.company.email,
  "taxID": DB.company.mst,
  "address": { "@type": "PostalAddress", "streetAddress": "Tầng 6, Rosana Tower, 60 Nguyễn Đình Chiểu", "addressLocality": "TP. Hồ Chí Minh", "addressCountry": "VN" },
  "openingHoursSpecification": [{ "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "08:00", "closes": "17:00" }],
  "areaServed": { "@type": "City", "name": "Thành phố Hồ Chí Minh" },
  "sameAs": ["https://www.facebook.com/vietoffice", "https://www.youtube.com/@VIETOFFICEVN"]
};

function setMeta(attr, key, val) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", val);
}

function crumbLd(items) {
  return { "@type": "BreadcrumbList", "itemListElement": items.map((it, i) => ({ "@type": "ListItem", "position": i + 1, "name": it[0], "item": SITE + it[1] })) };
}

function listLd(name, slug, bldgs) {
  return { "@type": "ItemList", "name": name, "url": SITE + slug, "numberOfItems": bldgs.length,
    "itemListElement": bldgs.slice(0, 12).map((b, i) => ({ "@type": "ListItem", "position": i + 1, "url": SITE + b.slug, "name": b.name })) };
}

function genDesc(type, e) {
  if (!e) return "";
  if (type === "district") return `Danh sách ${e.count} tòa nhà văn phòng cho thuê ${e.name}, giá chào từ ${e.priceMin} USD/m², phí quản lý ${e.pqlMin}–${e.pqlMax} USD/m². VietOffice tư vấn, dẫn xem miễn phí.`;
  if (type === "street") return `Văn phòng cho thuê đường ${e.name}: ${e.count} tòa nhà (${e.grades[0]} Hạng A, ${e.grades[1]} Hạng B) tại ${e.dists.join(", ")}. Hồ sơ từng tòa: hạng, mặt sàn, phí quản lý, điều khoản.`;
  if (type === "ward") return `Văn phòng cho thuê ${e.name} (${e.dist}): ${e.count} tòa nhà, giá chào ${e.priceMin}–${e.priceMax} USD/m². Cập nhật địa giới Phường mới 2026.`;
  if (type === "pdp") return clip(`Cho thuê văn phòng ${e.name} (${e.grade}), giá ${e.price || "liên hệ"}, diện tích ${e.areas || "đang cập nhật"} tại ${e.addr}.`, 160);
  return clip(e.excerpt || e.intro || "", 158);
}

function applySeoHead(type, slug, title) {
  const homeDesc = document.querySelector('meta[name="description"]').dataset.home
    || document.querySelector('meta[name="description"]').getAttribute("content");
  document.querySelector('meta[name="description"]').dataset.home = homeDesc;
  let entity = null, graph = [ORG_LD], desc = homeDesc, image = imgUrl(DB.company.hero), ogType = "website";
  let canon = SITE + (slug || "");

  if (type === "district" && (entity = DIST_BY_SLUG.get(slug))) {
    graph.push(crumbLd([["Trang chủ", ""], ["Văn phòng cho thuê TP.HCM", "van-phong-cho-thue-hcm.htm"], [entity.name, slug]]));
    graph.push(listLd(entity.h1 || entity.name, slug, getDistrictBuildings(entity)));
  } else if (type === "segment" && (entity = SEG_BY_SLUG.get(slug))) {
    graph.push(crumbLd([["Trang chủ", ""], [entity.name, slug]]));
    graph.push(listLd(entity.h1 || entity.name, slug, getSegmentBuildings(entity)));
  } else if (type === "street" && (entity = STREET_BY_SLUG.get(slug))) {
    const pd = DIST_BY_NAME.get(entity.dists[0]);
    graph.push(crumbLd([["Trang chủ", ""], ...(pd ? [[pd.name, pd.slug]] : []), [`Đường ${entity.name}`, slug]]));
    graph.push(listLd(`Văn phòng cho thuê đường ${entity.name}`, slug, getStreetBuildings(entity)));
  } else if (type === "ward" && (entity = WARD_BY_SLUG.get(slug))) {
    const pd = DIST_BY_NAME.get(entity.dist);
    graph.push(crumbLd([["Trang chủ", ""], ...(pd ? [[pd.name, pd.slug]] : []), [entity.name, slug]]));
    graph.push(listLd(entity.h1 || entity.name, slug, getWardBuildings(entity)));
  } else if (type === "pdp" && (entity = BLDG_BY_SLUG.get(slug))) {
    const pd = DIST_BY_NAME.get(entity.dist);
    image = imgUrl((entity.imgs && entity.imgs[0]) || entity.thumb);
    graph.push(crumbLd([["Trang chủ", ""], ...(pd ? [[pd.name, pd.slug]] : []), [entity.name, slug]]));
    graph.push({ "@type": "Place", "name": entity.name, "url": canon, "image": image,
      "address": { "@type": "PostalAddress", "streetAddress": entity.addr, "addressLocality": "TP. Hồ Chí Minh", "addressCountry": "VN" } });
  } else if (type === "article" && (entity = ART_BY_SLUG.get(slug))) {
    ogType = "article";
    image = imgUrl(entity.cover || DB.company.hero);
    graph.push(crumbLd([["Trang chủ", ""], ["Cẩm nang thuê văn phòng", "tin-tuc.htm"], [entity.h1, slug]]));
    graph.push({ "@type": "Article", "headline": entity.h1, "image": image, "mainEntityOfPage": canon,
      "author": { "@type": "Organization", "name": "Phòng Nghiên cứu Thị trường VietOffice", "url": SITE },
      "publisher": { "@id": SITE + "#organization" }, "inLanguage": "vi-VN" });
  } else if (type === "journal") {
    graph.push(crumbLd([["Trang chủ", ""], ["Cẩm nang thuê văn phòng", slug]]));
    desc = `Cẩm nang thuê văn phòng TP.HCM: ${DB.articles.length} bài hướng dẫn về giá thuê, chi phí ẩn, phân hạng tòa nhà và địa giới Phường mới 2026 từ VietOffice.`;
  } else if (type === "service") {
    entity = DB.services[slug] || SEG_BY_SLUG.get(slug) || null;
    graph.push(crumbLd([["Trang chủ", ""], [(entity && (entity.h1 || entity.name)) || title.split("|")[0].trim(), slug]]));
  } else {
    graph.push({ "@type": "WebSite", "@id": SITE + "#website", "name": "VietOffice", "url": SITE, "inLanguage": "vi-VN", "publisher": { "@id": SITE + "#organization" } });
  }
  if (entity) desc = entity.metaDesc || genDesc(type, entity) || homeDesc;
  if (entity && entity.slug) canon = SITE + entity.slug;
  graph.forEach(g => { if (g["@type"] === "Place") g.url = canon; });

  document.querySelector('meta[name="description"]').setAttribute("content", desc);
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
  link.href = canon;
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", desc);
  setMeta("property", "og:url", canon);
  setMeta("property", "og:image", image);
  setMeta("property", "og:type", ogType);
  const ld = document.getElementById("vo-jsonld");
  if (ld) ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

function isKnownSlug(raw) {
  const l = String(raw || "").replace(/^https?:\/\/vietoffice\.vn\/?/i, "").replace(/^\/+/, "").split("#")[0].split("?")[0].toLowerCase();
  return !l || l === "index.html" || DIST_BY_SLUG.has(l) || SEG_BY_SLUG.has(l) || WARD_BY_SLUG.has(l) || BLDG_BY_SLUG.has(l)
    || ART_BY_SLUG.has(l) || l === "tin-tuc.htm" || l === "cam-nang-thue-van-phong.htm" || !!DB.services[l]
    || ["gioi-thieu.htm", "ky-gui.htm", "lien-he.htm"].includes(l);
}

function hashSlug() {
  const raw = (location.hash || "").replace(/^#\/?/, "");
  try { return decodeURIComponent(raw); } catch (e) { return raw; }
}

function syncUrl(slug, opts) {
  if (opts.fromHistory || opts.noUrl) return;
  const target = location.pathname + location.search + (slug ? "#" + slug : "");
  if (target === location.pathname + location.search + location.hash) return;
  if (opts.replace) history.replaceState({ slug }, "", target);
  else {
    try { history.replaceState({ ...(history.state || {}), y: opts.prevY != null ? opts.prevY : window.scrollY }, ""); } catch (e) {}
    history.pushState({ slug }, "", target);
  }
}


const VO_LEAD_ENDPOINT = window.VO_LEAD_ENDPOINT || "";
const PHONE_RE = /^(?:\+?84|0)(?:3|5|7|8|9)\d{8}$|^(?:\+?84|0)2\d{9}$/;

function leadMsg(form, ctx, text, ok) {
  let box = form.querySelector(".lead-msg");
  if (!box) {
    box = document.getElementById(`form-confirm-${ctx}`) || document.createElement("div");
    box.classList.add("lead-msg");
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    if (!box.parentNode) form.appendChild(box);
  }
  box.style.display = "block";
  box.style.color = "";
  box.classList.remove("is-info");
  box.classList.toggle("is-error", !ok);
  box.innerHTML = text;
}

function submitLead(e, ctx) {
  e.preventDefault();
  const form = e.target;
  const inputs = Array.from(form.querySelectorAll("input"));
  const nameEl = inputs.find(i => i.type === "text");
  const phoneEl = inputs.find(i => i.type === "tel");
  const needEl = inputs.filter(i => i.type === "text").slice(1).pop();
  inputs.forEach(i => i.removeAttribute("aria-invalid"));
  const name = (nameEl && nameEl.value || "").trim();
  const phone = (phoneEl && phoneEl.value || "").replace(/[\s.\-()]/g, "");
  if (name.length < 2) { nameEl.setAttribute("aria-invalid", "true"); nameEl.focus(); leadMsg(form, ctx, "Vui lòng nhập họ tên hoặc tên công ty.", false); return false; }
  if (!PHONE_RE.test(phone)) { phoneEl.setAttribute("aria-invalid", "true"); phoneEl.focus(); leadMsg(form, ctx, "Số điện thoại chưa đúng (VD: 0905 220 055).", false); return false; }
  const need = (needEl && needEl.value || "").trim();
  const pageUrl = SITE + (currentRoute.slug || "");
  const payload = { name, phone, need, page: pageUrl, source: ctx, title: document.title };
  const fallback = () => {
    const body = `Họ tên / Công ty: ${name}\nĐiện thoại: ${phone}\nNhu cầu: ${need || "(chưa ghi)"}\nTrang: ${pageUrl}`;
    window.location.href = `mailto:info@vietoffice.vn?subject=${encodeURIComponent("Yêu cầu tư vấn văn phòng – " + name)}&body=${encodeURIComponent(body)}`;
    leadMsg(form, ctx, 'Email đã được soạn sẵn — bấm <strong>Gửi</strong> trong ứng dụng email để hoàn tất. Nếu email không mở, vui lòng gọi <a href="tel:0905220055"><strong>0905 220 055</strong></a> hoặc <a href="https://zalo.me/0905220055" target="_blank" rel="noopener">nhắn Zalo</a> để chúng tôi nhận yêu cầu.', true);
    form.querySelector(".lead-msg").classList.add("is-info");
  };
  const btn = form.querySelector('button[type="submit"]');
  if (btn && btn.dataset.busy === "1") return false;
  const lock = (ms) => { if (!btn) return; btn.dataset.busy = "1"; btn.disabled = true; if (ms) setTimeout(() => { btn.dataset.busy = ""; btn.disabled = false; }, ms); };
  const unlock = () => { if (btn) { btn.dataset.busy = ""; btn.disabled = false; } };
  if (!VO_LEAD_ENDPOINT) { lock(4000); fallback(); return false; }
  lock(0);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  let sent = false;
  fetch(VO_LEAD_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: ctrl.signal })
    .then(r => { if (!r.ok) throw new Error(String(r.status)); sent = true; })
    .catch(() => {})
    .then(() => {
      clearTimeout(timer); unlock();
      if (sent) { form.reset(); leadMsg(form, ctx, "Đã gửi yêu cầu. Chuyên viên VietOffice sẽ gọi lại trong giờ làm việc (08:00–17:00).", true); }
      else fallback();
    });
  return false;
}

function contactCardHtml() {
  const c = DB.company;
  const mapQ = encodeURIComponent("Rosana Tower, 60 Nguyễn Đình Chiểu, TP. Hồ Chí Minh");
  return `
    <div class="contact-card">
      <div class="contact-row"><span class="contact-lbl">Văn phòng</span><span>${esc(c.address)} · <a href="https://www.google.com/maps/search/?api=1&query=${mapQ}" target="_blank" rel="noopener">Xem bản đồ</a></span></div>
      <div class="contact-row"><span class="contact-lbl">Hotline tiếng Việt</span><a class="mono-val" href="tel:0905220055">0905 220 055</a></div>
      <div class="contact-row"><span class="contact-lbl">Hotline English</span><a class="mono-val" href="tel:0906710066">0906 710 066</a></div>
      <div class="contact-row"><span class="contact-lbl">Tổng đài</span><a class="mono-val" href="tel:02839901432">028 3990 1432</a></div>
      <div class="contact-row"><span class="contact-lbl">Email</span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></div>
      <div class="contact-row"><span class="contact-lbl">Zalo</span><a href="https://zalo.me/0905220055" target="_blank" rel="noopener">zalo.me/0905220055</a></div>
      <div class="contact-row"><span class="contact-lbl">Giờ làm việc</span><span>${esc(c.hours)}, thứ Hai – thứ Sáu</span></div>
      <div class="contact-row"><span class="contact-lbl">Mã số thuế</span><span class="mono-val">${esc(c.mst)}</span></div>
    </div>`;
}

function navigateSlug(rawSlug, opts = {}) {
  const prevY = window.scrollY;
  let slug = String(rawSlug || "").replace(/^https?:\/\/vietoffice\.vn\/?/i, "").replace(/^\/+/, "").split("#")[0].split("?")[0];
  if (window.VO_CHI_TRANG_CHU && slug && slug.toLowerCase() !== "index.html") {
    if (document.querySelector("#vo-app-stage .lx-home") && currentRoute.type === "home") {
      showToast("Bản xem thử này chỉ gồm trang chủ mới.");
      if (opts.fromHistory) history.replaceState(null, "", location.pathname + location.search);
      return;
    }
    slug = "";
  }
  const low = slug.toLowerCase();

  let html = "";
  let pageTitle = "Văn Phòng TP.HCM, Hiểu Trọn Từng Tòa Nhà | VietOffice";
  let routeType = "home";
  let activeTab = "";
  let isFallback = false;

  if (!low || low === "index.html") {
    routeType = "home"; activeTab = "home";
    html = renderHome();
  } else if (DIST_BY_SLUG.has(low)) {
    const d = DIST_BY_SLUG.get(low);
    routeType = "district"; activeTab = low === "van-phong-cho-thue-quan-1.htm" ? "district-q1" : "";
    pageTitle = d.title.slice(0, 60);
    html = renderDistrictHub(d);
  } else if (SEG_BY_SLUG.has(low)) {
    const seg = SEG_BY_SLUG.get(low);
    if (seg.kind === "service") {
      routeType = "service"; pageTitle = seg.title.slice(0, 60);
      html = renderServicePage(low);
    } else {
      routeType = "segment"; pageTitle = seg.title.slice(0, 60);
      html = renderSegmentHub(seg);
    }
  } else if (STREET_BY_SLUG.has(low)) {
    const st = STREET_BY_SLUG.get(low);
    routeType = "street";
    pageTitle = clipTitle(`Văn Phòng Cho Thuê Đường ${st.name} | VietOffice`, 60);
    html = renderStreetHub(st);
  } else if (WARD_BY_SLUG.has(low)) {
    const w = WARD_BY_SLUG.get(low);
    routeType = "ward"; activeTab = low === "van-phong-cho-thue-phuong-sai-gon.htm" ? "ward-saigon" : "";
    pageTitle = w.title.slice(0, 60);
    html = renderWardHub(w);
  } else if (BLDG_BY_SLUG.has(low)) {
    const b = BLDG_BY_SLUG.get(low);
    routeType = "pdp"; activeTab = low === "toa-nha-bitexco-financial-tower-sp59.htm" ? "pdp-bitexco" : "";
    pageTitle = clipTitle(`${b.name} | ${bDist(b)} · VietOffice`, 60);
    html = renderPdp(b);
  } else if (ART_BY_SLUG.has(low)) {
    const a = ART_BY_SLUG.get(low);
    routeType = "article"; activeTab = low === "danh-sach-cac-phuong-sap-nhap-tai-tp-hcm-moi-nhat-2026.htm" ? "guide-2026" : "";
    pageTitle = a.title.slice(0, 60);
    html = renderArticle(a);
  } else if (low === "tin-tuc.htm" || low === "cam-nang-thue-van-phong.htm") {
    routeType = "journal";
    pageTitle = "Cẩm Nang Thuê Văn Phòng TP.HCM 2026 | VietOffice";
    html = renderJournalArchive();
  } else if (DB.services[low] || ["gioi-thieu.htm", "ky-gui.htm", "lien-he.htm"].includes(low)) {
    routeType = "service";
    pageTitle = `${(DB.services[low] && DB.services[low].h1) || "VietOffice"} | VietOffice`.slice(0, 60);
    html = renderServicePage(low);
  } else {
    routeType = "home"; activeTab = "home";
    html = renderHome();
    showToast(`Chuyển về dữ liệu hệ thống cho: /${slug}`);
    isFallback = true;
  }

  currentRoute = { type: routeType, slug: low, tplKey: activeTab || routeType };
  listState = { price: "ALL", grade: "ALL", dist: "ALL", dir: "ALL", street: "ALL", q: "", sort: "default", page: 1, pageSize: 12 };
  t1Expanded = false;
  homeSearchActive = null;

  closeMobNav();
  if (!opts.keepDom) document.getElementById("vo-app-stage").innerHTML = html;
  document.title = pageTitle;
  applySeoHead(routeType, isFallback ? "" : low, pageTitle);
  syncUrl(isFallback ? "" : low, isFallback ? { ...opts, replace: true, fromHistory: false } : { ...opts, prevY });

  document.querySelectorAll(".demo-tab").forEach(btn => {
    const on = btn.dataset.tpl === activeTab;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-selected", on ? "true" : "false");
  });
  const mobSel = document.getElementById("demo-mob-select");
  if (mobSel && activeTab) mobSel.value = activeTab;
  const slugEl = document.getElementById("demo-active-slug");
  if (slugEl) slugEl.textContent = low ? "/" + low : "vietoffice.vn/";

  if (routeType === "home") { renderWardExplorer("home"); lxHeroInit(); }
  if (routeType === "article" && low === "danh-sach-cac-phuong-sap-nhap-tai-tp-hcm-moi-nhat-2026.htm") renderWardExplorer("guide");
  if (routeType === "district" || routeType === "segment" || routeType === "ward") renderActiveListing();
  if (routeType === "pdp") recalcTco();

  syncCompareUI();
  applyI18n(currentLang);
  refreshTelemetry();
  updateFloatingDockVisibility();
  if (opts.fromHistory) {
    const y = (history.state && history.state.y) || 0;
    requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" }));
  } else if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: "instant" });
  document.documentElement.classList.remove("vo-deep");
  if (!opts.replace && !opts.keepScroll && !opts.fromHistory) {
    const h = document.querySelector("#vo-app-stage h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
}

function switchTemplate(key, opts = {}) {
  const map = {
    "home": "",
    "district-q1": "van-phong-cho-thue-quan-1.htm",
    "ward-saigon": "van-phong-cho-thue-phuong-sai-gon.htm",
    "pdp-bitexco": "toa-nha-bitexco-financial-tower-sp59.htm",
    "guide-2026": "danh-sach-cac-phuong-sap-nhap-tai-tp-hcm-moi-nhat-2026.htm"
  };
  if (key in map) navigateSlug(map[key], opts);
  else navigateSlug(key, opts);
}


function syncHeroWards() {
  const dist = document.getElementById("hero-district-sel")?.value || "";
  const wSel = document.getElementById("hero-ward-sel");
  if (!wSel) return;
  const list = dist ? DB.wards.filter(w => w.dist === dist) : DB.wards.slice(0, 20);
  wSel.innerHTML = `<option value="">${dist ? `Tất cả Phường mới ${dist}` : "Tất cả 40 Phường mới"}</option>`
    + list.map(w => `<option value="${esc(w.slug)}">${esc(w.name)} (${w.count} tòa)</option>`).join("");
}

function runConciergeSearch() {
  const dist = document.getElementById("hero-district-sel")?.value || "";
  const wardSlug = document.getElementById("hero-ward-sel")?.value || "";
  const seg = document.getElementById("hero-segment-sel")?.value || "";
  const budget = document.getElementById("hero-budget-sel")?.value || "";
  const kw = (document.getElementById("hero-keyword-inp")?.value || "").trim();

  if (wardSlug && !seg && !budget && !kw) { navigateSlug(wardSlug); return; }
  if (dist && !wardSlug && !seg && !budget && !kw) {
    const dObj = DIST_BY_NAME.get(dist);
    if (dObj) { navigateSlug(dObj.slug); return; }
  }

  let res = DB.buildings.slice();
  if (dist) res = res.filter(b => b.dist === dist);
  if (wardSlug) {
    const wObj = WARD_BY_SLUG.get(wardSlug);
    if (wObj) res = res.filter(b => (wObj.bIds || []).includes(b.id) || b.wardSlug === wardSlug);
  }
  if (seg) res = res.filter(b => b.grade === seg || b.segs.includes(seg));
  if (budget === "under15") res = res.filter(b => !b.isMonth && b.priceNum > 0 && b.priceNum < 15);
  if (budget === "15to28") res = res.filter(b => !b.isMonth && b.priceNum >= 15 && b.priceNum <= 28);
  if (budget === "over28") res = res.filter(b => !b.isMonth && b.priceNum > 28);
  if (kw) {
    const nq = normalizeVi(kw);
    res = res.filter(b => normalizeVi(`${b.name} ${b.addr} ${b.street} ${b.ward} ${b.dist} ${b.investor}`).includes(nq));
  }

  homeSearchActive = { list: res, page: 1, label: [dist, wardSlug ? (WARD_BY_SLUG.get(wardSlug)?.name || "") : "", seg, kw ? `"${kw}"` : ""].filter(Boolean).join(" · ") || "Toàn bộ TP.HCM" };
  renderHomeSearchSlice();
  document.getElementById("toa-nha-noi-bat")?.scrollIntoView({ behavior: "smooth" });
}

function renderHomeSearchSlice() {
  if (!homeSearchActive) return;
  const grid = document.getElementById("portfolio-grid");
  const pager = document.getElementById("home-portfolio-pager");
  const banner = document.getElementById("home-search-banner");
  const bTxt = document.getElementById("home-search-banner-txt");
  const list = homeSearchActive.list;
  const pageSize = 12;
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  const start = (homeSearchActive.page - 1) * pageSize;
  const slice = list.slice(start, start + pageSize);

  if (banner) banner.style.display = "flex";
  if (bTxt) bTxt.innerHTML = `Tìm thấy <strong>${fmtNum(list.length)} tòa nhà thực tế</strong> khớp tiêu chí <strong>${esc(homeSearchActive.label)}</strong> (tìm kiếm tức thì không sinh URL rác).`;
  if (grid) grid.innerHTML = slice.length ? slice.map((b, i) => cardHtml(b, i < 4 && homeSearchActive.page === 1)).join("") : '<p style="grid-column:1/-1;color:var(--muted);">Không có tòa nhà nào khớp bộ lọc — thử bỏ bớt điều kiện hoặc tìm theo tên đường.</p>';
  if (pager) {
    pager.innerHTML = totalPages > 1
      ? `<div class="vo-pager js-filter-zone"><div class="vo-pager-info">Trang ${homeSearchActive.page} / ${totalPages} (${fmtNum(list.length)} kết quả)</div><div class="vo-pager-btns"><button type="button" class="vo-pg-btn" ${homeSearchActive.page===1?"disabled":""} onclick="homeSearchActive.page--;renderHomeSearchSlice();">← Trước</button><button type="button" class="vo-pg-btn" ${homeSearchActive.page===totalPages?"disabled":""} onclick="homeSearchActive.page++;renderHomeSearchSlice();">Sau →</button></div></div>`
      : "";
  }
  syncCompareUI();
  refreshTelemetry();
}

function filterHomePortfolio(dist, btn) {
  homeSearchActive = null;
  const banner = document.getElementById("home-search-banner");
  if (banner) banner.style.display = "none";
  const pager = document.getElementById("home-portfolio-pager");
  if (pager) pager.innerHTML = "";
  document.querySelectorAll("[data-home-dist]").forEach(b => b.classList.toggle("active", b === btn));
  const grid = document.getElementById("portfolio-grid");
  const list = dist === "ALL"
    ? DB.buildings.slice(0, t1Expanded ? 12 : 4)
    : (BLDGS_BY_DIST.get(dist) || []).slice(0, 8);
  if (grid) grid.innerHTML = list.map((b, i) => cardHtml(b, i < 4)).join("");
  syncCompareUI();
  refreshTelemetry();
}

function toggleExpand12() {
  t1Expanded = !t1Expanded;
  homeSearchActive = null;
  const banner = document.getElementById("home-search-banner");
  if (banner) banner.style.display = "none";
  const grid = document.getElementById("portfolio-grid");
  const btn = document.getElementById("btn-expand-12");
  const list = t1Expanded ? DB.buildings.slice(0, 12) : [
    BLDG_BY_SLUG.get("toa-nha-bitexco-financial-tower-sp59.htm"),
    BLDG_BY_SLUG.get("toa-nha-saigon-centre-tower-1-sp60.htm"),
    BLDG_BY_SLUG.get("the-hallmark-sp67.htm"),
    BLDG_BY_SLUG.get("toa-nha-m-plaza-saigon-sp2.htm")
  ].filter(Boolean);
  if (grid) grid.innerHTML = list.map((b, i) => cardHtml(b, i < 4)).join("");
  if (btn) btn.textContent = t1Expanded ? "Thu gọn danh sách" : "Xem thêm 12 tòa nhà tiêu biểu";
  syncCompareUI();
  refreshTelemetry();
}

function resetHomePortfolio() {
  t1Expanded = false;
  homeSearchActive = null;
  const banner = document.getElementById("home-search-banner");
  if (banner) banner.style.display = "none";
  const pager = document.getElementById("home-portfolio-pager");
  if (pager) pager.innerHTML = "";
  filterHomePortfolio("ALL", document.querySelector("[data-home-dist='ALL']"));
}

function renderWardExplorer(prefix) {
  const inp = document.getElementById(`${prefix}-ward-lookup-inp`);
  const sel = document.getElementById(`${prefix}-ward-lookup-dist`);
  const box = document.getElementById(`${prefix}-ward-lookup-res`);
  if (!box) return;
  const q = normalizeVi(inp ? inp.value : "");
  const dist = sel ? sel.value : "";
  const hits = DB.wards.filter(w => {
    if (dist && w.dist !== dist) return false;
    if (!q) return true;
    return normalizeVi(`${w.name} ${w.dist} ${getWardOldInfo(w)} ${(w.streets || []).join(" ")}`).includes(q);
  }).slice(0, 6);
  box.innerHTML = hits.length ? hits.map(w => `
    <div class="ward-res-card">
      <div class="ward-res-name">${esc(w.name)} (${esc(w.dist)})</div>
      <div class="ward-res-old">${esc(getWardOldInfo(w))}</div>
      <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--teal);">${w.count} tòa · ${w.priceMin}–${w.priceMax} USD/m²</div>
      <button type="button" class="ward-res-btn" onclick="navigateSlug('${esc(w.slug)}')">Mở ${w.count} tòa nhà tại phường này ${ICO_ARROW_R}</button>
    </div>`).join("") : '<div style="grid-column:1/-1;font-size:12.8px;color:var(--muted);">Không có phường khớp từ khóa — thử nhập Bến Nghé, Đa Kao, Võ Thị Sáu hoặc Thảo Điền.</div>';
}

function setPdpImg(idx) {
  if (!activePdpBldg) return;
  const imgs = activePdpBldg.imgs && activePdpBldg.imgs.length ? activePdpBldg.imgs : [activePdpBldg.thumb];
  if (!imgs[idx]) return;
  const img = document.getElementById("pdp-main-img");
  const cap = document.getElementById("pdp-main-cap");
  if (img) img.src = imgUrl(imgs[idx]);
  if (cap) cap.textContent = idx === 0 ? `Mặt đứng ${activePdpBldg.name}` : `Hình ảnh thực tế #${idx + 1}`;
  document.querySelectorAll("[data-pdp-idx]").forEach(b => b.classList.toggle("active", Number(b.dataset.pdpIdx) === idx));
}

function setTcoArea(area, btn) {
  const inp = document.getElementById("tco-area-inp");
  if (inp) inp.value = area;
  document.querySelectorAll("[data-tco-area]").forEach(b => b.classList.toggle("active", b === btn));
  recalcTco();
}

function jumpTcoArea(area) {
  const btn = document.querySelector(`[data-tco-area="${area}"]`);
  setTcoArea(area, btn);
  const sec = document.getElementById("pdp-tco-section");
  if (sec) sec.scrollIntoView({ behavior: "smooth", block: "center" });
}

function recalcTco() {
  const b = activePdpBldg;
  if (!b) return;
  const qty = Math.max(1, Number(document.getElementById("tco-area-inp")?.value || 100));
  const bikes = Math.max(0, Number(document.getElementById("tco-bikes-inp")?.value || 0));
  const cars = Math.max(0, Number(document.getElementById("tco-cars-inp")?.value || 0));

  const rent = b.isMonth ? (b.monthNum * qty) : Math.round(qty * (b.priceNum || 20));
  const pql = b.isMonth ? 0 : Math.round(qty * (b.pqlNum || 0));
  const vat = Math.round((rent + pql) * 0.10);
  const baseVat = rent + pql + vat;
  const giaXe = (txt, num) => /bao gồm/i.test(String(txt || "")) ? 0 : (num || 0);
  const park = Math.round(bikes * giaXe(b.moto, b.motoNum) + cars * giaXe(b.car, b.carNum));
  const xeBaoGom = /bao gồm/i.test(String(b.moto || "")) && /bao gồm/i.test(String(b.car || ""));
  const xeChuaGia = !xeBaoGom && !(b.motoNum > 0) && !(b.carNum > 0);
  const grand = baseVat + park;
  const vndTrieu = ((grand * 25500) / 1000000).toFixed(1).replace(".", ",");

  const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setT("tco-out-area", b.isMonth ? `${qty} gói × ${fmtNum(b.monthNum)}$` : `${qty} m² × ${b.priceNum}$`);
  setT("tco-out-rent", `${fmtNum(rent)} USD`);
  setT("tco-out-pql", pql > 0 ? `${fmtNum(pql)} USD` : esc(b.pql));
  setT("tco-out-vat", `${fmtNum(vat)} USD`);
  setT("tco-out-base-vat", `${fmtNum(baseVat)} USD`);
  setT("tco-out-park-lbl", `${bikes} xe máy · ${cars} ô tô`);
  setT("tco-out-park", xeBaoGom ? "Đã bao gồm" : (xeChuaGia ? "Theo tòa nhà" : `${fmtNum(park)} USD`));
  setT("tco-out-grand", `${fmtNum(grand)} USD / tháng`);
  setT("tco-out-vnd", `≈ ${vndTrieu} triệu VNĐ/tháng (tỷ giá tham khảo 25.500đ)`);

  if (grand > 0) {
    const sw = (id, v) => { const el = document.getElementById(id); if (el) el.style.width = `${((v / grand) * 100).toFixed(1)}%`; };
    sw("tco-bar-rent", rent); sw("tco-bar-pql", pql); sw("tco-bar-vat", vat); sw("tco-bar-park", park);
  }
}


const CMP_MAX = 4;
let cmpPickerOpen = false;
let cmpPickerQuery = "";
const CMP_HAYSTACK = new Map();

function cmpHaystack(b) {
  let k = CMP_HAYSTACK.get(b.id);
  if (k == null) {
    k = normalizeVi([b.name, b.street, b.addr, b.ward, b.dist, b.grade].filter(Boolean).join(" "));
    CMP_HAYSTACK.set(b.id, k);
  }
  return k;
}

function cmpDedupeKey(b) {
  return normalizeVi(b.name) + "|" + normalizeVi(b.dist);
}

function getComparePickerData(q, selectedList) {
  const chosen = new Set(compareIds);
  const chosenKeys = new Set(selectedList.map(cmpDedupeKey));
  const dists = new Set(selectedList.map(b => b.dist).filter(Boolean));
  const grades = new Set(selectedList.map(b => b.grade).filter(Boolean));
  const dedupePick = (ranked, limit) => {
    const seen = new Set(chosenKeys);
    const out = [];
    for (const [, b] of ranked) {
      const dk = cmpDedupeKey(b);
      if (seen.has(dk)) continue;
      seen.add(dk);
      out.push(b);
    }
    return { items: out.slice(0, limit), total: out.length };
  };
  const nq = normalizeVi(q);
  if (nq) {
    const toks = nq.split(/\s+/).filter(Boolean);
    const hits = [];
    for (const b of DB.buildings) {
      if (chosen.has(b.id)) continue;
      const hay = cmpHaystack(b);
      if (!toks.every(t => hay.includes(t))) continue;
      const nn = normalizeVi(b.name);
      let sc = 0;
      if (nn.startsWith(nq)) sc += 100;
      else if (nn.includes(nq)) sc += 60;
      if (dists.has(b.dist)) sc += 14;
      if (grades.has(b.grade)) sc += 10;
      if (b.status === "Đang cho thuê") sc += 8;
      if (b.thumb) sc += 4;
      hits.push([sc, b]);
    }
    hits.sort((a, c) => c[0] - a[0] || (c[1].priceNum || 0) - (a[1].priceNum || 0));
    const res = dedupePick(hits, 8);
    return { items: res.items, total: res.total, mode: "search" };
  }
  const scored = [];
  for (const b of DB.buildings) {
    if (chosen.has(b.id)) continue;
    let sc = 0;
    if (selectedList.length) {
      if (dists.has(b.dist) && grades.has(b.grade)) sc += 45;
      else if (dists.has(b.dist)) sc += 24;
      else if (grades.has(b.grade)) sc += 18;
    } else if (b.grade === "Hạng A") {
      sc += 20;
    }
    if (b.status === "Đang cho thuê") sc += 12;
    if (b.priceNum > 0) sc += 6;
    if (b.thumb) sc += 4;
    scored.push([sc, b]);
  }
  scored.sort((a, c) => c[0] - a[0] || (c[1].priceNum || 0) - (a[1].priceNum || 0));
  const res = dedupePick(scored, 6);
  return { items: res.items, total: res.total, mode: selectedList.length ? "suggested" : "featured" };
}

function renderComparePickerResultsHtml(q, selectedList) {
  const data = getComparePickerData(q, selectedList);
  const hint = data.mode === "search"
    ? (data.total ? `Tìm thấy ${data.total} tòa nhà` : "Không tìm thấy tòa nhà phù hợp.")
    : (data.mode === "suggested" ? "Gợi ý cùng khu vực & phân hạng" : "Tòa nhà nổi bật trong giỏ hàng");
  if (!data.items.length) {
    return `<div class="cmp-picker-hint">${hint}</div><div class="cmp-picker-empty">Không tìm thấy tòa nhà phù hợp.</div>`;
  }
  return `
    <div class="cmp-picker-hint">${hint}</div>
    <div class="cmp-picker-grid">
      ${data.items.map(b => `
        <button type="button" class="cmp-pick-item" data-pick-id="${b.id}" onclick="addCompareFromPicker(${b.id})">
          <img src="${imgUrl(b.thumb)}" alt="" loading="lazy">
          <span class="cmp-pick-info">
            <span class="cmp-pick-name">${esc(b.name)}</span>
            <span class="cmp-pick-meta"><span>${esc(b.dist)}</span> · <span>${esc(b.grade)}</span> · <span>${esc(b.price)}</span></span>
          </span>
          <span class="cmp-pick-btn">+ Thêm</span>
        </button>`).join("")}
    </div>`;
}

function renderComparePickerHtml(selectedList) {
  const hasItems = selectedList.length > 0;
  return `
    <div class="cmp-picker" id="cmp-picker-panel">
      <div class="cmp-picker-top">
        <div class="cmp-picker-head">
          <span class="cmp-picker-title">Chọn tòa nhà để đối chiếu</span>
          <span class="cmp-picker-count">Đã chọn ${selectedList.length}/${CMP_MAX} tòa</span>
        </div>
        ${hasItems ? `<button type="button" class="cmp-picker-close" onclick="toggleComparePicker(false)">Đóng</button>` : ""}
      </div>
      <div class="cmp-picker-input-wrap">
        <svg class="cmp-picker-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input id="cmp-picker-inp" class="cmp-picker-inp" type="text" value="${esc(cmpPickerQuery)}" placeholder="Tìm tên tòa nhà, tên đường hoặc quận..." autocomplete="off" oninput="onComparePickerInput(this.value)" onkeydown="onComparePickerKey(event)">
        <button type="button" id="cmp-picker-clr" class="cmp-picker-clr" aria-label="Xóa" onclick="clearComparePickerQuery()"${cmpPickerQuery ? "" : " hidden"}>×</button>
      </div>
      <div id="cmp-picker-results">${renderComparePickerResultsHtml(cmpPickerQuery, selectedList)}</div>
    </div>`;
}

function toggleComparePicker(force) {
  if (compareIds.length >= CMP_MAX) { cmpPickerOpen = false; return; }
  cmpPickerOpen = typeof force === "boolean" ? force : !cmpPickerOpen;
  if (!cmpPickerOpen) cmpPickerQuery = "";
  openCompareModal(true);
  if (cmpPickerOpen) {
    const modal = document.querySelector("#compare-modal .cmp-modal");
    if (modal) modal.scrollTop = 0;
    const inp = document.getElementById("cmp-picker-inp");
    if (inp) inp.focus();
  }
}

function onComparePickerInput(val) {
  cmpPickerQuery = val;
  const clr = document.getElementById("cmp-picker-clr");
  if (clr) clr.hidden = !val;
  const box = document.getElementById("cmp-picker-results");
  if (box) {
    const list = compareIds.map(id => BLDG_BY_ID.get(id)).filter(Boolean);
    box.innerHTML = renderComparePickerResultsHtml(val, list);
  }
}

function clearComparePickerQuery() {
  cmpPickerQuery = "";
  const inp = document.getElementById("cmp-picker-inp");
  if (inp) { inp.value = ""; inp.focus(); }
  onComparePickerInput("");
}

function onComparePickerKey(e) {
  if (e.key === "Enter" && !e.isComposing) {
    const first = document.querySelector("#cmp-picker-results .cmp-pick-item");
    if (first && cmpPickerQuery.trim()) {
      e.preventDefault();
      addCompareFromPicker(Number(first.dataset.pickId));
    }
  }
}

function addCompareFromPicker(id) {
  if (compareIds.includes(id) || compareIds.length >= CMP_MAX) return;
  toggleCompare(id);
  cmpPickerQuery = "";
  cmpPickerOpen = compareIds.length < 2;
  openCompareModal(true);
  if (cmpPickerOpen) {
    const inp = document.getElementById("cmp-picker-inp");
    if (inp) inp.focus();
  }
}

function removeCompareInModal(id) {
  toggleCompare(id);
  if (!compareIds.length) { cmpPickerQuery = ""; cmpPickerOpen = false; }
  openCompareModal(true);
}

function toggleCompare(id) {
  const idx = compareIds.indexOf(id);
  if (idx >= 0) {
    compareIds.splice(idx, 1);
  } else {
    if (compareIds.length >= CMP_MAX) { showToast("Đã đạt tối đa 4 tòa nhà — mở bảng So sánh để gỡ bớt."); return; }
    compareIds.push(id);
  }
  try { localStorage.setItem("vo_real_compare_v1", JSON.stringify(compareIds)); } catch (e) {}
  syncCompareUI();
  updateFloatingDockVisibility();
}

function syncCompareUI() {
  document.querySelectorAll(".cmp-count-val").forEach(el => el.textContent = String(compareIds.length));
  const fc = document.getElementById("fc-compare-btn");
  if (fc) fc.classList.toggle("has-items", compareIds.length > 0);
  document.querySelectorAll("[data-cmp-id]").forEach(btn => {
    const on = compareIds.includes(Number(btn.dataset.cmpId));
    btn.classList.toggle("is-added", on);
    btn.innerHTML = on ? "✓ Đã chọn" : ICO_CMP;
  });
}

function openCompareModal(preservePicker) {
  if (!preservePicker) { cmpPickerOpen = false; cmpPickerQuery = ""; }
  const body = document.getElementById("cmp-modal-body");
  const list = compareIds.map(id => BLDG_BY_ID.get(id)).filter(Boolean);
  const canAdd = list.length < CMP_MAX;
  const remain = CMP_MAX - list.length;
  if (!list.length) {
    body.innerHTML = `
      <p class="cmp-empty-lead">Chưa chọn tòa nhà nào. Tìm nhanh bên dưới để thêm tối đa 4 tòa nhà vào bảng đối chiếu.</p>
      ${renderComparePickerHtml(list)}
      <div class="cmp-modal-ft">
        <button type="button" class="cmp-btn-ghost" onclick="closeCompareModal()">Đóng để xem danh sách</button>
      </div>`;
  } else {
    const addTh = canAdd ? `<th class="cmp-add-col"><button type="button" class="cmp-add-slot${cmpPickerOpen ? " is-active" : ""}" onclick="toggleComparePicker()" aria-expanded="${cmpPickerOpen ? "true" : "false"}" aria-controls="cmp-picker-panel"><span class="cmp-add-plus" aria-hidden="true">+</span><span class="cmp-add-lbl">Thêm tòa nhà</span><span class="cmp-add-sub">Còn ${remain} vị trí</span></button></th>` : "";
    const addTd = canAdd ? `<td class="cmp-add-td" aria-hidden="true"></td>` : "";
    body.innerHTML = `
      ${cmpPickerOpen && canAdd ? renderComparePickerHtml(list) : ""}
      <div class="cmp-table-wrap">
        <table class="cmp-table">
          <thead><tr><th class="cmp-row-lbl">Tòa nhà</th>${list.map(b => `<th><div class="cmp-th-card"><button type="button" class="cmp-rm" onclick="removeCompareInModal(${b.id});">× Bỏ</button><img src="${imgUrl(b.thumb)}" alt="${esc(b.name)}"><div class="cmp-th-name">${esc(b.name)}</div></div></th>`).join("")}${addTh}</tr></thead>
          <tbody>
            <tr><td class="cmp-row-lbl">Giá chào thuê</td>${list.map(b => `<td class="cmp-price">${esc(b.price)}</td>`).join("")}${addTd}</tr>
            <tr><td class="cmp-row-lbl">Phí quản lý (PQL)</td>${list.map(b => `<td class="mono-val">${esc(b.pql)}</td>`).join("")}${addTd}</tr>
            <tr><td class="cmp-row-lbl">Phân hạng</td>${list.map(b => `<td><span class="cmp-tag">${esc(b.grade)}</span></td>`).join("")}${addTd}</tr>
            <tr><td class="cmp-row-lbl">Địa chỉ 2026</td>${list.map(b => `<td>${esc(b.addr)}</td>`).join("")}${addTd}</tr>
            <tr><td class="cmp-row-lbl">Diện tích cắt</td>${list.map(b => `<td class="mono-val">${esc(b.areas)}</td>`).join("")}${addTd}</tr>
            <tr><td class="cmp-row-lbl">Hướng / Kết cấu</td>${list.map(b => `<td>${esc(b.dir)} · ${esc(b.floors ? b.floors + " tầng" : "—")}</td>`).join("")}${addTd}</tr>
            <tr><td class="cmp-row-lbl">Gửi xe máy / Ô tô</td>${list.map(b => `<td class="mono-val">${esc(b.moto)} / ${esc(b.car)}</td>`).join("")}${addTd}</tr>
            <tr><td class="cmp-row-lbl">Hồ sơ chi tiết</td>${list.map(b => `<td><button type="button" class="cmp-btn-ghost" style="padding:6px 10px;font-size:12px;" onclick="closeCompareModal();navigateSlug('${esc(b.slug)}');">Xem hồ sơ →</button></td>`).join("")}${addTd}</tr>
          </tbody>
        </table>
      </div>
      <div class="cmp-modal-ft">
        <button type="button" class="cmp-btn-ghost" onclick="compareIds=[];try{localStorage.removeItem('vo_real_compare_v1')}catch(e){};syncCompareUI();closeCompareModal();">Xóa danh sách</button>
        <div class="cmp-ft-right">
          ${canAdd ? `<button type="button" class="cmp-btn-ghost" onclick="toggleComparePicker()">+ Thêm tòa nhà</button>` : ""}
          <button type="button" class="cmp-btn-primary" onclick="const f=document.getElementById('cmp-lead-form');f.hidden=false;f.querySelector('input').focus();">Nhận bảng so sánh chi tiết</button>
        </div>
      </div>
      <form id="cmp-lead-form" class="cmp-lead-form" hidden novalidate onsubmit="return submitLead(event,'cmp')">
        <input class="js-inp" type="text" placeholder="Họ tên / Công ty *" autocomplete="name">
        <input class="js-inp" type="tel" placeholder="Số điện thoại / Zalo *" autocomplete="tel">
        <input class="js-inp" type="text" readonly data-no-en value="${esc("So sánh: " + list.map(b => b.name).join(", "))}">
        <button type="submit" class="cmp-btn-primary">Nhận bảng so sánh chi tiết</button>
        <div id="form-confirm-cmp" class="lead-msg" style="display:none;"></div>
        <p class="lead-privacy">Thông tin chỉ dùng để VietOffice liên hệ tư vấn cho bạn.</p>
      </form>`;
  }
  document.getElementById("compare-modal").classList.add("open");
}
function closeCompareModal() {
  const el = document.getElementById("compare-modal");
  if (el) el.classList.remove("open");
  cmpPickerOpen = false;
  cmpPickerQuery = "";
}
function openScopeModal() { const el = document.getElementById("scope-compare-modal"); if (el) el.classList.add("open"); }
function closeScopeModal() { const el = document.getElementById("scope-compare-modal"); if (el) el.classList.remove("open"); }


function refreshTelemetry() {
  const stage = document.getElementById("vo-app-stage");
  const allA = Array.from(document.querySelectorAll("a[href]"));
  const hiddenMainA = Array.from(stage.querySelectorAll("a[href]")).filter(a => {
    let el = a;
    while (el && el !== document.body) {
      if (getComputedStyle(el).display === "none") return true;
      el = el.parentElement;
    }
    return false;
  }).length;
  const blankInt = allA.filter(a => a.getAttribute("target") === "_blank" && (a.getAttribute("href") || "").startsWith("https://vietoffice.vn")).length;
  const h1Count = document.querySelectorAll("h1").length;
  const budget = BUDGET_BY_TYPE[currentRoute.type] || 78;
  const pass = allA.length <= budget && h1Count === 1 && hiddenMainA === 0 && blankInt === 0;

  const badge = document.getElementById("demo-budget-badge");
  if (badge) {
    badge.textContent = `${allA.length} / ${budget}`;
    badge.classList.toggle("is-fail", !pass);
  }
  const sum = document.getElementById("xray-dom-summary");
  if (sum) sum.textContent = `Links: ${allA.length}/${budget} (${pass ? "PASS" : "CHECK"})  H1: ${h1Count}  Ẩn: ${hiddenMainA}  _blank nội: ${blankInt}`;
  const setCnt = (id, sel) => { const el = document.getElementById(id); if (el) el.textContent = String(document.querySelectorAll(sel).length); };
  setCnt("xray-cnt-kpi", '[data-pr="kpi-core"]');
  setCnt("xray-cnt-upward", '[data-pr="upward-loop"]');
  setCnt("xray-cnt-js", '[data-pr="js-protected"]');
  setCnt("xray-cnt-entity", '[data-pr="entity-2026"]');
}

function toggleXRayMode() {
  xrayActive = !xrayActive;
  document.body.classList.toggle("xray-active", xrayActive);
  const btn = document.getElementById("btn-toggle-xray");
  if (btn) btn.classList.toggle("active", xrayActive);
  const hud = document.getElementById("xray-hud");
  if (xrayActive && window.innerWidth <= 767 && hud) {
    hud.classList.add("is-collapsed");
    const cbtn = document.getElementById("xray-hud-collapse-btn");
    if (cbtn) cbtn.textContent = "Mở rộng";
  }
  refreshTelemetry();
}

function toggleXRayCollapse() {
  const hud = document.getElementById("xray-hud");
  const cbtn = document.getElementById("xray-hud-collapse-btn");
  if (!hud) return;
  const col = hud.classList.toggle("is-collapsed");
  if (cbtn) cbtn.textContent = col ? "Mở rộng" : "Thu gọn";
}

function toggleMobNav() {
  const open = document.body.classList.toggle("mob-nav-open");
  const btn = document.getElementById("mob-menu-btn");
  if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
}
function closeMobNav() {
  document.body.classList.remove("mob-nav-open");
  const btn = document.getElementById("mob-menu-btn");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

const EN_DICT = {
  "Trang chủ": "Home", "Menu": "Menu", "Tìm kiếm": "Search", "So sánh": "Compare", "So sánh (": "Compare (",
  "Văn Phòng Cho Thuê": "Offices for Lease", "Theo Hạng": "By Grade", "Giá Rẻ": "Budget", "Trọn Gói": "Serviced",
  "Nguyên Căn": "Whole Building", "Văn Phòng Ảo": "Virtual Office", "Chia Sẻ · Co-Working": "Co-Working",
  "Cẩm nang & Tin tức": "Guides & News", "Ký gửi cho thuê": "List your property", "Hotline EN:": "English hotline:",
  "Phường Mới 2026 trọng điểm": "Key 2026 new wards", "Điều hướng chính": "Main navigation", "Chuyển ngôn ngữ": "Language",
  "VietOffice – Trang chủ": "VietOffice – Home", "Tiếng Việt": "Tiếng Việt", "Trợ lý trực tuyến VietOffice": "VietOffice online assistant",
  "Công cụ so sánh và gọi nhanh": "Compare & quick call",
  "Tư vấn bất động sản văn phòng · TP. Hồ Chí Minh": "Office Real Estate Advisory · Ho Chi Minh City",
  "Khu vực": "Area", "Phường mới 2026": "2026 new ward", "Phân khúc": "Segment", "Ngân sách": "Budget",
  "Tên tòa nhà / Tuyến đường": "Building / Street", "Truy cập nhanh": "Quick access", "Tất cả Phường mới": "All new wards",
  "Mọi phân khúc": "All segments", "Mọi mức giá": "Any budget", "Chọn Quận": "Choose district", "Chọn Phân khúc": "Choose segment",
  "Chọn Ngân sách": "Choose budget", "Chọn Phường mới 2026": "Choose 2026 new ward", "Bitexco, Lê Duẩn, M-Plaza, eTown...": "Bitexco, Le Duan, M-Plaza, eTown...",
  "15 – 28 USD/m²": "15 – 28 USD/m²",
  "Tòa nhà văn phòng cho thuê có đầy đủ giá chào, phí quản lý và diện tích trống thực tế tại TP.HCM.": "Office buildings for lease in HCMC with verified asking rents, management fees and available space.",
  "Miễn phí toàn bộ quy trình tư vấn, dẫn xem mặt bằng và đàm phán hợp đồng thuê.": "Advisory, site visits and lease negotiation are completely free of charge.",
  "Được tin chọn bởi": "Trusted by", "các doanh nghiệp trong nước & quốc tế": "local & international companies",
  "Văn phòng cho thuê theo Quận & Phường mới": "Offices for lease by district & new ward",
  "Các khu vực trọng điểm & mở rộng khác tại TP. Hồ Chí Minh": "Other key & emerging areas in Ho Chi Minh City",
  "Tra cứu văn phòng theo Phường mới sau sáp nhập": "Find offices by post-merger new ward",
  "Gõ tên phường cũ (Bến Nghé, Đa Kao, Võ Thị Sáu, Thảo Điền...) hoặc chọn Quận": "Type a former ward (Ben Nghe, Da Kao, Vo Thi Sau, Thao Dien...) or pick a district",
  "Nhập tên phường cũ hoặc phường mới (VD: Bến Nghé, Xuân Hòa, An Khánh)...": "Type a former or new ward (e.g. Ben Nghe, Xuan Hoa, An Khanh)...",
  "Tất cả Quận TP.HCM": "All HCMC districts", "Tra thử: Bến Nghé": "Try: Ben Nghe", "Tra: Bến Nghé": "Try: Ben Nghe",
  "Lọc quận tra cứu phường mới": "Filter district for ward lookup",
  "Giải pháp mặt bằng theo từng giai đoạn tăng trưởng": "Workspace solutions for every stage of growth",
  "Cân bằng tối ưu giữa hình ảnh tập đoàn, mặt sàn rộng và tổng chi phí vận hành hàng tháng.": "The right balance of corporate image, generous floor plates and monthly running cost.",
  "Trụ sở doanh nghiệp, showroom và tổ hợp văn phòng sở hữu toàn quyền nhận diện thương hiệu.": "Headquarters, showrooms and office complexes with full brand control.",
  "Địa chỉ đăng ký kinh doanh trung tâm, lễ tân chuyên nghiệp, nhận thư từ và phòng họp theo giờ.": "A central registered business address, professional reception, mail handling and hourly meeting rooms.",
  "Không gian làm việc đầy đủ nội thất, phòng họp chuẩn quốc tế sẵn sàng vận hành trong ngày.": "Fully furnished workspace and international-standard meeting rooms, ready the same day.",
  "Trọn Gói & Co-Working": "Serviced & Co-Working", "Văn Phòng Hạng A": "Grade A Offices", "Văn Phòng Hạng B": "Grade B Offices",
  "Văn Phòng Hạng C": "Grade C Offices", "Văn Phòng Giá Rẻ": "Budget Offices", "Tòa Nhà Nguyên Căn": "Whole Buildings", "Dịch Vụ Văn Phòng Ảo": "Virtual Office Service",
  "Các tòa nhà văn phòng tiêu biểu tại TP.HCM": "Featured office buildings in HCMC", "Tiêu biểu": "Featured",
  "Xóa bộ lọc": "Clear filters", "Đồng hành cùng doanh nghiệp từ khảo sát đến ngày nhận bàn giao.": "With you from first site visit to handover day.",
  "Tiếp nhận bài toán & tiêu chuẩn vận hành": "Understand your brief & operating needs",
  "Minh bạch đơn giá thuê net, phí quản lý, VAT, phí ngoài giờ và hạn mức bãi xe của từng tòa nhà sát nhu cầu nhất.": "Transparent net rent, management fee, VAT, overtime charges and parking quotas for each shortlisted building.",
  "Tổ chức khảo sát thực tế cùng ban quản lý": "Site visits with building management",
  "Chuyên viên khu vực điều phối lịch xem mặt bằng thực tế, kiểm tra hiện trạng kỹ thuật và hạ tầng hoàn toàn miễn phí.": "Area specialists schedule viewings and check technical condition and infrastructure — free of charge.",
  "Đàm phán giá thuê & điều khoản hợp đồng": "Negotiate rent & lease terms",
  "Hỗ trợ thương lượng giá thuê, thời gian miễn phí thi công nội thất (fit-out) và rà soát điều khoản bàn giao, đặt cọc.": "Support negotiating rent, rent-free fit-out periods and reviewing handover and deposit terms.",
  "Nhận bảng giá mặt bằng trống sát ngân sách doanh nghiệp": "Get available spaces that match your budget",
  "Họ tên / Công ty *": "Full name / Company *", "Họ tên / Doanh nghiệp *": "Full name / Company *", "Số điện thoại / Zalo *": "Phone / Zalo *",
  "Nhu cầu (Quận, diện tích, ngân sách)": "Needs (district, size, budget)", "Thông tin chỉ dùng để VietOffice liên hệ tư vấn cho bạn.": "Your details are only used by VietOffice to contact you.",
  "Cẩm nang thuê văn phòng TP.HCM": "HCMC office leasing guide", "Đọc chi tiết": "Read more", "Đọc bài đầy đủ": "Read full article",
  "Khu vực trọng điểm": "Key areas", "Phân khúc & Loại hình": "Segments & types", "Thông tin & Chính sách": "Company",
  "Giới thiệu VietOffice": "About VietOffice", "Ký gửi văn phòng cho thuê": "List your office", "Cẩm nang thuê văn phòng": "Leasing guide",
  "Liên hệ tư vấn": "Contact us", "Giấy CNĐKDN / MST:": "Business reg. / Tax ID:", "CÔNG TY TNHH ĐẦU TƯ PHÁT TRIỂN VIETOFFICE": "VIETOFFICE INVESTMENT & DEVELOPMENT CO., LTD",
  "Dịch vụ Văn phòng ảo": "Virtual office service", "Văn phòng chia sẻ · Co-Working": "Shared office · Co-Working",
  "· Hotline VN:": "· Vietnamese hotline:", "Zalo OA": "Zalo OA",
  "Lọc mức giá": "Price filter", "Tất cả mức giá": "All prices", "Mọi Hạng & Loại hình": "All grades & types", "Mọi Hạng": "All grades",
  "Mọi Hướng": "Any orientation", "Lọc theo Hạng": "Filter by grade", "Lọc Hạng": "Filter by grade", "Lọc theo Hướng": "Filter by orientation",
  "Tìm tên tòa / tên đường...": "Search building / street...", "Tìm tên tòa / tuyến đường...": "Search building / street...",
  "Sắp xếp": "Sort", "Sắp xếp giá": "Sort by price", "Sắp xếp: Tiêu biểu": "Sort: Featured", "Giá thấp → cao": "Price: low → high",
  "Giá cao → thấp": "Price: high → low", "Khớp": "Matching", "tòa nhà": "buildings", "tòa": "bldgs", "← Trước": "← Prev", "Sau →": "Next →",
  "Phân hạng": "Grade", "Giá thuê net": "Net rent", "Phí quản lý (PQL)": "Management fee", "Miễn phí thi công (Fit-out)": "Rent-free fit-out",
  "Cao ốc Hạng A, B, C, Trọn gói & Nguyên căn": "Grade A, B, C, serviced & whole buildings",
  "Khung phí quản lý (PQL) thực tế": "Actual management-fee range", "Lựa chọn theo phân hạng": "Choose by grade",
  "Mở rộng theo tiêu chuẩn tòa nhà": "Browse by building standard", "So sánh ngân sách các Quận liền kề": "Compare budgets in neighbouring districts",
  "Tài liệu tham khảo & Giải đáp": "References & FAQ", "Số lượng cao ốc và mặt bằng giá thuê thực tế thống kê trực tiếp từ giỏ hàng VietOffice.": "Building counts and actual rents compiled directly from VietOffice listings.",
  "So sánh trực quan biên độ giá thuê giữa các tiểu khu Phường mới giúp doanh nghiệp chọn đúng vị trí tối ưu ngân sách.": "Compare rent ranges across new wards to pick the location that best fits your budget.",
  "USD/tháng": "USD/month", "Khung giá": "Price range", "Mức giá trung vị": "Median price", "Khung giá (USD/m²)": "Price range (USD/m²)", "Khung giá (USD/tháng)": "Price range (USD/month)", "Mức giá trung vị (USD/m²)": "Median price (USD/m²)",
  "Mức giá trung vị (USD/tháng)": "Median price (USD/month)", "Nguồn cung thực tế toàn TP.HCM": "Actual supply across HCMC",
  "Phân bổ khắp trung tâm & cửa ngõ": "Spread across the centre & gateways", "Khám phá theo Quận trọng điểm": "Explore key districts",
  "Phân khúc liên quan": "Related segments", "Các mô hình văn phòng khác": "Other office types", "Chuyển nhanh sang từng Quận": "Jump to a district",
  "Hợp nhất từ các phường cũ": "Merged from former wards", "Khu vực Quận trực thuộc": "Parent district", "Quận trung tâm": "Central district",
  "Các Phường mới tiếp giáp Phường Sài Gòn": "New wards next to Saigon Ward", "trục": "streets", "Phường": "wards",
  "Danh sách Văn phòng Hạng A tại TP.HCM": "Grade A offices in HCMC", "Danh sách Văn phòng Giá rẻ tại TP.HCM": "Budget offices in HCMC",
  "Danh sách Văn phòng Trọn gói tại TP.HCM": "Serviced offices in HCMC", "Danh sách Tòa nhà Nguyên căn tại TP.HCM": "Whole buildings in HCMC",
  "Cần đối chiếu danh sách tòa nhà theo tiêu chí thực tế?": "Need a shortlist that fits your real criteria?",
  "Giá chào thuê niêm yết": "Listed asking rent", "USD / m² / tháng": "USD / m² / month", "Không gian kiến trúc & sảnh": "Architecture & lobby",
  "Bảng diện tích chào thuê & dự toán nhanh": "Available units & quick estimate", "Diện tích cắt": "Unit size", "Ước tính nhân sự": "Est. headcount",
  "Trạng thái": "Status", "Đang cho thuê": "Available", "Tính chi phí": "Estimate cost", "Thông số vận hành & điều khoản thuê": "Operations & lease terms",
  "Hạng tòa nhà": "Building grade", "Hướng tòa nhà": "Orientation", "Quy mô kết cấu": "Structure", "Diện tích sàn / Tổng DT": "Floor plate / GFA",
  "Giá thuê niêm yết": "Listed rent", "Phí gửi xe máy / Ô tô": "Motorbike / car parking", "Đặt cọc / Thanh toán": "Deposit / Payment",
  "Chủ đầu tư": "Developer", "Điện lạnh & Ngoài giờ": "A/C & overtime", "Dự toán tổng chi phí thuê hàng tháng (TCO)": "Monthly total cost of occupancy (TCO)",
  "Tính trực tiếp theo đơn giá thật của": "Calculated from the actual rates of", "Chọn nhanh diện tích sàn cắt:": "Quick unit size:",
  "Diện tích (m²)": "Area (m²)", "Cơ cấu chi phí / tháng": "Monthly cost breakdown", "Tiền thuê net (": "Net rent (",
  "Tiền thuê + PQL + VAT": "Rent + mgmt fee + VAT", "Gửi xe (": "Parking (", "Khám phá thêm khu vực & phân khúc tương đương": "Explore similar areas & segments",
  "Đặt lịch xem mặt bằng trống": "Book a viewing", "Thỏa thuận": "Negotiable", "Chưa bao gồm / Thỏa thuận": "Not included / Negotiable",
  "Chưa bao gồm": "Not included", "Đang cập nhật": "Updating", "Đang cập nhật / Đang cập nhật": "Updating", "Trọn tòa / gói": "Whole building / package",
  "Tòa nhà": "Building", "Văn phòng": "Office",
  "Công cụ đối chiếu giỏ hàng thực tế": "Side-by-side comparison", "So sánh nhanh tối đa 4 tòa nhà văn phòng": "Compare up to 4 office buildings",
  "Giá chào thuê": "Asking rent", "Hướng / Kết cấu": "Orientation / Floors",
  "Gửi xe máy / Ô tô": "Motorbike / car parking", "Hồ sơ chi tiết": "Full profile", "Xem hồ sơ →": "View profile →", "Xóa danh sách": "Clear list",
  "× Bỏ": "× Remove", "Đóng": "Close", "Xóa": "Clear", "Địa chỉ 2026": "2026 address",
  "Thêm tòa nhà": "Add building", "+ Thêm tòa nhà": "+ Add building", "+ Thêm": "+ Add",
  "Chọn tòa nhà để đối chiếu": "Add a building to compare",
  "Tìm tên tòa nhà, tên đường hoặc quận...": "Search by building name, street or district...",
  "Gợi ý cùng khu vực & phân hạng": "Suggested in the same area & grade",
  "Tòa nhà nổi bật trong giỏ hàng": "Featured buildings in our portfolio",
  "Không tìm thấy tòa nhà phù hợp.": "No matching buildings found.",
  "Chưa chọn tòa nhà nào. Tìm nhanh bên dưới để thêm tối đa 4 tòa nhà vào bảng đối chiếu.": "No buildings selected yet. Search below to add up to 4 buildings to compare.",
  "Đóng để xem danh sách": "Close to browse listings",
  "Cẩm nang & Nghiên cứu thị trường": "Guides & Market Research", "Cẩm nang & Tin tức thị trường": "Guides & Market News",
  "Phòng Nghiên cứu Thị trường VietOffice": "VietOffice Market Research", "Nghiên cứu liên quan": "Related research",
  "Giải pháp doanh nghiệp · VietOffice TP.HCM": "Business solutions · VietOffice HCMC", "Đăng ký tư vấn nhanh": "Quick enquiry",
  "Gửi yêu cầu tư vấn": "Send an enquiry", "Ký gửi tòa nhà / mặt bằng": "List a building / space", "Gửi thông tin mặt bằng cho thuê": "Submit your space for lease",
  "Gửi thông tin ký gửi": "Submit listing", "Địa chỉ tòa nhà & diện tích ký gửi": "Building address & area", "Liên hệ": "Contact", "Giới thiệu": "About",
  "Văn phòng": "Office", "Hotline tiếng Việt": "Vietnamese hotline", "Hotline English": "English hotline", "Tổng đài": "Switchboard",
  "Email": "Email", "Zalo": "Zalo", "Giờ làm việc": "Office hours", "Mã số thuế": "Tax ID", "Xem bản đồ": "View map", "Hotline:": "Hotline:",
  "Tư vấn mặt bằng & pháp lý": "Space & legal advisory",
  "Vị trí chiến lược": "Strategic locations", "Phân khúc & Mô hình không gian": "Segments & workspace types", "Năng lực tư vấn": "Our advisory",
  "Góc nhìn thị trường & Pháp lý 2026": "Market & legal insights 2026", "Phân vùng địa giới hành chính 2026": "2026 administrative boundaries",
  "PHƯỜNG MỚI 2026": "NEW WARD 2026", "Phường mới 2026": "2026 new ward", "Phường mới 2026 có nguồn cung": "2026 new wards with supply",
  "Hồ sơ thông số kỹ thuật thực tế": "Technical specifications", "Tổng quan kiến trúc & vị trí": "Architecture & location",
  "Diện tích cắt đang chào thuê thực tế": "Units currently available", "Công cụ dự toán tài chính doanh nghiệp": "Business cost estimator",
  "Phương án đối chiếu cùng khu vực": "Alternatives in the same area", "Lọc nhanh theo Quận & ngân sách": "Quick filter by district & budget",
  "Hạng A": "Grade A", "Hạng B": "Grade B", "Hạng C": "Grade C", "Tòa nhà Nguyên căn": "Whole building", "Nguyên căn": "Whole building",
  "Trọn gói": "Serviced", "Giá rẻ": "Budget", "Toàn bộ TP.HCM": "All of HCMC", "Quận 2 · Thủ Thiêm": "District 2 · Thu Thiem",
  "CẨM NANG THUÊ VĂN PHÒNG": "LEASING GUIDE", "DỰ TOÁN NGÂN SÁCH": "BUDGETING", "PHONG THỦY VĂN PHÒNG": "OFFICE FENG SHUI",
  "PHÂN HẠNG & THỊ TRƯỜNG": "GRADES & MARKET", "ĐỊA GIỚI MỚI 2026": "NEW BOUNDARIES 2026",
  "Trung tâm Tài chính & CBD": "Financial centre & CBD", "Trục di sản & đại sứ quán": "Heritage & embassy corridor",
  "Cửa ngõ Đông Bắc trung tâm": "North-east gateway to the centre", "Trục Nguyễn Văn Trỗi – Sân bay": "Nguyen Van Troi – Airport corridor",
  "Khu Đô thị mới Thủ Thiêm": "Thu Thiem new urban area", "Cửa ngõ Sân bay Tân Sơn Nhất": "Tan Son Nhat Airport gateway",
  "Trung tâm thương mại Nam Sài Gòn": "South Saigon business hub", "Trục Ba Tháng Hai – Sư Vạn Hạnh": "3 Thang 2 – Su Van Hanh corridor",
  "Trục Bến Vân Đồn ven sông": "Ben Van Don riverside", "Trục An Dương Vương – Nguyễn Trãi": "An Duong Vuong – Nguyen Trai corridor",
  "Khu vực Lê Đại Hành – Lãnh Binh Thăng": "Le Dai Hanh – Lanh Binh Thang area", "Khu Bắc TP.HCM – Quang Trung": "North HCMC – Quang Trung",
  "Cửa ngõ Đông TP.HCM – Xa lộ Hà Nội": "East HCMC gateway – Hanoi Highway", "Khu Công Nghệ Cao TP.HCM": "Saigon Hi-Tech Park",
  "Trục Đại lộ Võ Văn Kiệt": "Vo Van Kiet Boulevard", "Khu Tây TP.HCM – Lũy Bán Bích": "West HCMC – Luy Ban Bich",
  "Tổng hợp toàn thị trường TP.HCM": "The whole HCMC market", "Cao ốc biểu tượng chuẩn LEED / WELL": "Landmark LEED / WELL towers",
  "Cân bằng vị trí trung tâm và ngân sách": "Central location within budget", "Linh hoạt diện tích 30–300 m² cho SME": "Flexible 30–300 m² for SMEs",
  "Ngân sách tối ưu dưới 16 USD/m²": "Best value under 16 USD/m²", "Đầy đủ nội thất, vận hành ngay trong ngày": "Fully furnished, ready the same day",
  "Trụ sở độc lập, toàn quyền nhận diện thương hiệu": "Standalone HQ with full branding", "Địa chỉ đăng ký kinh doanh trung tâm Quận 1, Quận 3": "Registered address in District 1 & 3",
  "Không gian làm việc linh hoạt cho nhóm & chuyên gia": "Flexible space for teams & freelancers", "Kho vận, logistics & nhà xưởng tiêu chuẩn TP.HCM": "Warehouses, logistics & factories in HCMC",
  "Tư vấn & khảo sát miễn phí 100%": "100% free advisory & viewings",
  "Vui lòng nhập họ tên hoặc tên công ty.": "Please enter your name or company.",
  "Số điện thoại chưa đúng (VD: 0905 220 055).": "Phone number looks incorrect (e.g. 0905 220 055).",
  "Đã gửi yêu cầu. Chuyên viên VietOffice sẽ gọi lại trong giờ làm việc (08:00–17:00).": "Request sent. A VietOffice advisor will call you back during office hours (08:00–17:00).",
  "Email đã được soạn sẵn — bấm": "Your email is ready — press", "Gửi": "Send",
  "trong ứng dụng email để hoàn tất. Nếu email không mở, vui lòng gọi": "in your mail app to finish. If it doesn't open, please call",
  "hoặc": "or", "nhắn Zalo": "message us on Zalo", "để chúng tôi nhận yêu cầu.": "so we can take your request.",
  "Nhận bảng so sánh chi tiết": "Get the detailed comparison",
  "Đã đạt tối đa 4 tòa nhà — mở bảng So sánh để gỡ bớt.": "Maximum of 4 buildings — open Compare to remove one.",
  "VietOffice · Cho thuê văn phòng TP.HCM": "VietOffice · Office for lease, Ho Chi Minh City",
  "Thuê văn phòng TP.HCM, biết trước tổng chi phí.": "Office space in Ho Chi Minh City, with the total cost known upfront.",
  "Thêm tiêu chí: phường mới, mức giá": "More criteria: new ward, price range",
  "Mức giá (không bắt buộc)": "Price range (optional)",
  "Nhận bảng so sánh 5 tòa": "Get a 5-building comparison",
  "Tòa nhà có giá chào, phí quản lý và diện tích trống thật.": "Buildings with verified asking rents, management fees and available space.",
  "Phường mới 2026, đối chiếu Nghị quyết 1685.": "2026 new wards, mapped to Resolution 1685.",
  "Tất cả quận có dữ liệu phường mới": "All districts with new-ward data",
  "Phường mới 2026 có văn phòng cho thuê, đối chiếu Nghị quyết 1685.": "2026 new wards with offices for lease, mapped to Resolution 1685.",
  "15 phút": "15 min",
  "Để có bảng so sánh tổng chi phí, trong giờ làm việc.": "To receive a total-cost comparison, during office hours.",
  "Trước khi mất cả tuần đi xem": "Before you spend a week on site visits",
  "Trước buổi khảo sát đầu tiên": "Before your first site visit",
  "Một tờ so sánh, đủ để chọn nơi đội ngũ làm việc nhiều năm.": "One comparison sheet, enough to choose where your team will work for years.",
  "Chọn diện tích đội ngũ cần; tổng chi phí được tính lại từ giá chào hiện tại.": "Pick the floor area your team needs; the total is recalculated from current asking rents.",
  "Tờ so sánh mẫu ·": "Sample comparison ·",
  "Tòa nhà": "Building",
  "Giá thuê": "Rent",
  "Phí quản lý": "Management fee",
  "Tổng mỗi tháng": "Monthly total",
  "Chưa có tòa phù hợp diện tích này.": "No building matches this floor area.",
  "Chọn diện tích": "Choose floor area",
  "Chọn theo khu vực": "Choose by area",
  "Mỗi quận, mỗi phường mới mở ra đủ giỏ hàng và bảng giá của khu vực đó.": "Each district and new ward opens its full listings and price table.",
  "Chọn theo cách đội ngũ làm việc": "Choose by how your team works",
  "Ba nhu cầu, bảy loại không gian": "Three needs, seven types of space",
  "Ba nhu cầu, sáu loại không gian": "Three needs, six types of space",
  "Cần hình ảnh và quy mô": "Image and scale",
  "Trụ sở, đội lớn, tiếp khách quốc tế.": "Headquarters, large teams, international visitors.",
  "Cần cân bằng chi phí": "Balanced cost",
  "Hình ảnh chuyên nghiệp, ngân sách được kiểm soát.": "A professional image on a controlled budget.",
  "Cần vào làm ngay": "Ready to move in",
  "Không thi công, không chờ bàn giao.": "No fit-out, no waiting for handover.",
  "Dành cho đội ngũ tiếp khách quốc tế ở lõi Quận 1, Quận 3 và Thủ Thiêm.": "For teams hosting international clients in the core of District 1, District 3 and Thu Thiem.",
  "Một tòa riêng cho trụ sở hoặc showroom, toàn quyền về nhận diện.": "A building of your own for a headquarters or showroom, with full control of your identity.",
  "Sàn rộng, vị trí trung tâm, chi phí hằng tháng vừa phải.": "Generous floors, central locations, moderate monthly cost.",
  "Diện tích 30–300 m² cho đội nhỏ cần giữ chi phí thấp.": "30–300 m² for small teams keeping costs low.",
  "Tối ưu ngân sách vận hành hằng tháng, đầy đủ tiện ích làm việc cơ bản.": "Optimised for lower monthly running costs, with essential office amenities.",
  "Nội thất và phòng họp có sẵn, đội ngũ dọn vào là làm việc.": "Furniture and meeting rooms in place: your team moves in and starts work.",
  "Địa chỉ đăng ký kinh doanh ở trung tâm, lễ tân, nhận thư và phòng họp theo giờ.": "A central registered address, reception, mail handling and hourly meeting rooms.",
  "Cách chúng tôi làm việc": "How we work",
  "Từ cuộc gọi đầu tiên tới ngày nhận bàn giao.": "From the first call to handover day.",
  "Bên thuê không trả phí tư vấn.": "Tenants pay no advisory fee.",
  "Mọi khoản phí nằm trong bảng so sánh, trước buổi xem.": "Every charge is in the comparison sheet, before any viewing.",
  "Một chuyên viên khu vực đi cùng quý khách tới ngày bàn giao.": "One area specialist stays with you until handover.",
  "Nghe bài toán của đội ngũ": "Understand your team's brief",
  "Số người, cách các phòng ban làm việc, thời điểm cần chuyển: năm phút trao đổi là đủ.": "Headcount, how departments work, when you need to move: a five-minute call is enough.",
  "Gửi bảng so sánh 5–10 tòa": "Send a 5–10 building comparison",
  "Giá thuê, phí quản lý, VAT, phí ngoài giờ và bãi xe của từng tòa, đặt cạnh nhau.": "Rent, management fee, VAT, overtime and parking for each building, side by side.",
  "Đi xem cùng ban quản lý": "View with building management",
  "Chuyên viên khu vực sắp lịch và cùng quý khách kiểm tra hiện trạng kỹ thuật tại chỗ.": "An area specialist arranges viewings and checks the technical condition on site with you.",
  "Đàm phán và rà hợp đồng": "Negotiate and review the lease",
  "Giá thuê, thời gian miễn phí thi công nội thất, điều khoản đặt cọc và bàn giao.": "Rent, rent-free fit-out period, deposit and handover terms.",
  "Tư vấn riêng · phản hồi trong 15 phút giờ làm việc": "Private advisory · reply within 15 minutes in office hours",
  "Cho chúng tôi biết đội ngũ cần gì.": "Tell us what your team needs.",
  "Chuyên viên phụ trách khu vực gửi 5 tòa đang có diện tích trống phù hợp, kèm tổng chi phí hằng tháng.": "Your area specialist sends 5 buildings with suitable space available, with the total monthly cost.",
  "Họ tên hoặc doanh nghiệp *": "Name or company *", "Nhu cầu mặt bằng của đội ngũ": "Workspace brief for your team", "Người phụ trách · Tên doanh nghiệp": "Contact name · Company", "Số Zalo hoặc di động nhận hồ sơ": "Direct phone or Zalo for the dossier", "Quy mô nhân sự, khu vực ưu tiên, ngân sách dự kiến hoặc ngày cần nhận bàn giao...": "Headcount, preferred area, target budget, or desired move-in date...",
  "Số điện thoại hoặc Zalo *": "Phone or Zalo *",
  "Đội ngũ cần gì? VD: 40 người, Quận 1, hai phòng họp": "What does your team need? E.g. 40 people, District 1, two meeting rooms",
  "Họ tên hoặc công ty": "Name or company",
  "Số điện thoại hoặc Zalo": "Phone or Zalo",
  "Nhu cầu của đội ngũ": "Your team's needs",
  "Tên phường cũ hoặc phường mới": "Former or new ward name",
  "Gửi yêu cầu so sánh": "Request the comparison",
  "Đã nhận yêu cầu. Bảng so sánh được gửi trong 15 phút giờ làm việc.": "Request received. The comparison arrives within 15 minutes in office hours.",
  "Thông tin chỉ dùng để VietOffice liên hệ tư vấn cho quý khách.": "Your details are only used by VietOffice to contact you.",
  "Góc nhìn thị trường & pháp lý 2026": "Market & legal outlook 2026",
  "Diện tích chào thuê": "Floor area offered",
  "Về tòa nhà": "About the building",
  "Diện tích": "Floor area",
  "Diện tích đang chào thuê": "Floor areas available",
  "Thông số": "Specifications",
  "Tổng chi phí": "Total cost",
  "Dự toán tổng chi phí thuê hằng tháng": "Estimated total monthly cost",
  "Chọn nhanh diện tích": "Quick area",
  "Chưa gồm điện tiêu thụ thực tế và phí ngoài giờ. Bảng so sánh gửi quý khách có đủ các khoản này.": "Excludes actual electricity use and overtime charges. The comparison we send you covers both.",
  "Xem riêng tòa nhà này": "Private viewing of this building", "Một chuyên viên khu vực đi cùng quý khách.": "An area specialist goes with you.",
  "Nhu cầu": "Your needs",
  "Đặt lịch xem riêng": "Book a private viewing",
  "Bên thuê không trả phí tư vấn. Thông tin chỉ dùng để VietOffice liên hệ quý khách.": "Tenants pay no advisory fee. Your details are only used by VietOffice to contact you.",
  "Hotline": "Hotline",
  "· phản hồi trong 15 phút giờ làm việc": "· reply within 15 minutes in office hours",
  "Cùng khu vực": "Same area",
  "Văn phòng TP.HCM, chọn khi đã hiểu trọn từng tòa nhà.": "Offices in Ho Chi Minh City, chosen with a full understanding of each building.",
  "Nhận hồ sơ 5 tòa": "Get 5 building dossiers",
  "Để nhận hồ sơ năm tòa phù hợp, trong giờ làm việc.": "To receive five matching building dossiers, during office hours.",
  "Đừng đi xem khi chưa rõ tổng tiền.": "Know the real monthly total before you tour.",
  "Cùng diện tích và cùng Hạng A, nhưng tổng tiền mỗi tháng có thể chênh cả trăm triệu vì phí quản lý, tiền cọc và cách chia sàn.": "Same area and same Grade A tier, yet monthly totals can differ by thousands of dollars once management fees, deposits and floor plates add up.",
  "Vì vậy VietOffice đặt sẵn 3 tòa thật ngay bên dưới: bấm chọn diện tích để thấy ngay tổng tiền thật trước khi hẹn đi xem.": "That is why VietOffice puts three real buildings side by side below: pick your area to see the real monthly cost before booking a viewing.",
  "So sánh thực tế · 3 tòa Hạng A": "Live comparison · 3 Grade A buildings",
  "Thuê net": "Net rent",
  "Phí quản lý (PQL)": "Management fee",
  "Giá chào thuê (net)": "Asking net rent",
  "Thuế VAT (10%)": "VAT (10%)",
  "Trên thuê + PQL": "On rent + mgmt fee",
  "Tổng thực chi / tháng (PQL + VAT 10%)": "True monthly cost (incl. mgmt + 10% VAT)",
  "Chênh lệch cộng dồn 1 năm": "1-year cumulative gap",
  "Tiền đặt cọc cần sẵn lúc ký (3 tháng)": "Upfront deposit at signing (3 months)",
  "Tiết kiệm nhất nhóm": "Lowest in group",
  "Điện lạnh giờ HC": "Office-hours A/C",
  "Đã bao gồm": "Included",
  "Chưa bao gồm": "Not included",
  "Gửi xe máy · Ô tô": "Motorbike · Car parking",
  "Hướng · Chủ đầu tư": "Orientation · Developer",
  "Nhận báo giá tòa này": "Request quote for this tower",
  "Diện tích": "Area",
  "Chi phí cho": "Cost for",
  "Chủ đầu tư": "Owner",
  "Quy mô": "Scale",
  "Sàn điển hình": "Typical floor",
  "Hướng tòa nhà": "Orientation",
  "Đặt cọc · Thanh toán": "Deposit · Payment",
  "Thuê + phí quản lý mỗi tháng": "Rent + management fee per month",
  "Theo yêu cầu": "On request", "Đã bao gồm": "Included", "Theo tòa nhà": "Per building",
  "Đang cập nhật": "Being updated",
  "Mọi điều khoản và chi phí nằm trong hồ sơ, trước buổi xem.": "Every term and cost is in the dossier, before any viewing.",
  "Gửi hồ sơ 5–10 tòa": "Send 5–10 building dossiers",
  "Chủ đầu tư, mặt sàn, giờ vận hành, điều khoản và chi phí của từng tòa, đặt cạnh nhau.": "Owner, floor plates, operating hours, terms and cost for each building, side by side.",
  "Chuyên viên phụ trách khu vực gửi hồ sơ 5 tòa đang có diện tích trống phù hợp với đội ngũ.": "Your area specialist sends dossiers on 5 buildings with space that suits your team.",
  "Đã nhận yêu cầu. Hồ sơ được gửi trong 15 phút giờ làm việc.": "Request received. The dossiers arrive within 15 minutes in office hours.",
  "Hồ sơ đang mở": "Open dossier", "Đang chào thuê": "Now offering",
  "Xem hồ sơ": "View dossier",
  "Tạm dừng": "Pause",
  "Tiếp tục": "Resume",
  "Hướng": "Orientation",
  "Hồ sơ tòa nhà trong giỏ hàng": "Building dossiers in our portfolio",
  "Chi phí & điều khoản": "Cost & terms",
  "Tổng diện tích": "Total area",
  "Đặt cọc": "Deposit",
  "Thanh toán": "Payment",
  "Phí gửi xe máy": "Motorbike parking",
  "Phí gửi ô tô": "Car parking",
  "Điện lạnh": "Air-conditioning",
  "Ngoài giờ": "Overtime",
  "Phường trong quận": "Wards in this district",
  "Giá theo phường": "Rent by ward",
  "Biên độ giá chào của từng phường, đặt cạnh nhau.": "Asking-rent range of each ward, side by side.",
  "Mọi hạng": "All grades", "Trong đó Hạng A · B · C": "Of which Grade A · B · C",
  "Tòa văn phòng dọc trục đường": "Office buildings along the street", "Phường mới 2026 có trục đường đi qua": "2026 new wards the street runs through",
  "Phường trên trục đường": "Wards along the street", "Số tòa trên trục đường đặt cạnh tổng nguồn cung của từng phường.": "Buildings on the street, set beside each ward's total supply.",
  "Toàn phường": "Whole ward", "Khu vực của trục đường": "Area of the street", "Quận và phân hạng": "District and grade",
  "Trục đường cùng khu vực": "Streets in the same area", "Các trục văn phòng lân cận": "Nearby office streets", "Giải đáp": "FAQ",
  "Văn phòng Hạng A TP.HCM": "Grade A offices, HCMC", "Văn phòng Hạng B TP.HCM": "Grade B offices, HCMC",
  "Theo hạng tòa nhà": "By building grade",
  "Các quận liền kề": "Neighbouring districts",
  "Tòa Hạng A · B · C": "Grade A · B · C buildings",
  "Chọn theo quận": "Choose by district",
  "Tìm tên tòa hoặc tên đường": "Search building or street",
  "Tìm tên tòa hoặc tuyến đường": "Search building or street",
  "Lọc mức giá": "Filter by price",
};

const EN_DIR = { "Bắc": "North", "Nam": "South", "Đông": "East", "Tây": "West", "Đông Bắc": "Northeast", "Đông Nam": "Southeast", "Tây Bắc": "Northwest", "Tây Nam": "Southwest" };

function enTok(s) {
  return String(s)
    .replace(/Văn phòng cho thuê /g, "")
    .replace(/\bQuận (\d+)/g, "District $1").replace(/\bQ\.(\d+)/g, "D$1")
    .replace(/Phường ((?:[A-ZÀ-ỸĐ][^\s(),·]*)(?: [A-ZÀ-ỸĐ][^\s(),·]*)*)/g, "$1 Ward")
    .replace(/Hạng ([ABC])/g, "Grade $1").replace(/Nguyên căn/g, "Whole building").replace(/Trọn gói/gi, "Serviced")
    .replace(/(^|\s)[Đđ]ường ([^,·()]+?)(?=$|\s*[,·()])/g, "$1$2 Street")
    .replace(/Giá rẻ/gi, "Budget").replace(/TP\.HCM/g, "HCMC").replace(/Thủ Thiêm/g, "Thu Thiem");
}

const EN_RULES = [
  [/^Chênh lệch mỗi tháng \((\d+) m²\)$/, "Monthly gap ($1 m²)"],
  [/^Đặt cọc lúc ký \((\d+) tháng\)$/, "Signing deposit ($1 months)"],
  [/^≈ (.+) VNĐ \/ tháng giữa thấp nhất và cao nhất$/, m => `≈ ${m[1].replace(/tỷ/g, "B").replace(/triệu/g, "M").replace(/,(\d)/g, ".$1")} VND / month (lowest vs highest)`],
  [/^≈ (.+) VNĐ \/ năm \(chưa gồm điện lạnh ngoài giờ\)$/, m => `≈ ${m[1].replace(/tỷ/g, "B").replace(/triệu/g, "M").replace(/,(\d)/g, ".$1")} VND / year (excl. overtime A/C)`],
  [/^≈ (.+) VNĐ tiền mặt giữ chỗ$/, m => `≈ ${m[1].replace(/tỷ/g, "B").replace(/triệu/g, "M").replace(/,(\d)/g, ".$1")} VND upfront cash deposit`],
  [/^≈ (.+) VNĐ · (.+) USD\/m² thực tế$/, m => `≈ ${m[1].replace(/tỷ/g, "B").replace(/triệu/g, "M").replace(/,(\d)/g, ".$1")} VND · ${m[2].replace(",", ".")} USD/m² all-in`],
  [/^≈ (.+) VNĐ$/, m => `≈ ${m[1].replace(/tỷ/g, "B").replace(/triệu/g, "M").replace(/,(\d)/g, ".$1")} VND`],
  [/^\+([\d.]+) USD \/ tháng$/, m => `+${m[1].replace(/\./g, ",")} USD / month`],
  [/^So sánh 4 tòa bất kỳ trong ([\d.]+) tòa$/, m => `Compare any 4 of ${m[1].replace(/\./g, ",")} buildings`],
  [/^Tính từ dữ liệu VietOffice ngày (.+) \(tỷ giá tham khảo 25\.500 VNĐ\/USD\)\. Chưa gồm phí gửi xe và điện lạnh ngoài giờ\.$/, "Calculated from VietOffice live data on $1 (ref. rate 25,500 VND/USD). Excludes parking and overtime A/C."],
  [/^(\d+) tầng · (\d+) hầm · Sàn (.+)$/, "$1 floors · $2 basements · Floor plate $3"],
  [/^Trục đường · (.+)$/, m => `Street corridor · ${enTok(m[1])}`],
  [/^Đường (.+) có (\d+) tòa văn phòng trong giỏ hàng VietOffice, thuộc (.+)\. Hồ sơ từng tòa ghi hạng, mặt sàn, phí quản lý và điều khoản thuê\.$/,
    m => `${m[1]} Street has ${m[2]} office buildings in the VietOffice portfolio, in ${enTok(m[3]).replace(/ và (\d+) phường khác/, " and $1 more wards")}. Each building profile lists grade, floor plate, management fee and lease terms.`],
  [/^Danh sách (\d+) tòa nhà văn phòng trên đường (.+)$/, "$1 office buildings on $2 Street"],
  [/^Đường (.+) đi qua (\d+) phường mới$/, "$1 Street runs through $2 new wards"],
  [/^(\d+) tòa trên đường (.+)$/, "$1 bldgs on $2 Street"],
  [/^Thuê văn phòng đường (.+)$/, "Renting offices on $1 Street"],
  [/^Văn phòng đường (.+) \((\d+) tòa\)$/, "$1 Street offices ($2 bldgs)"],
  [/^Đường (.+) \((\d+) tòa\)$/, "$1 Street ($2 bldgs)"],
  [/^Đường (.+) có những tòa văn phòng Hạng A nào\?$/, "Which Grade A office buildings are on $1 Street?"],
  [/^(\d+) tòa Hạng A(?:, (\d+) tòa đang cho thuê|, đều đang cho thuê): (.+?)( và (\d+) tòa khác)?\.$/, m => `${m[1]} Grade A buildings, ${m[2] ? `${m[2]} available` : "all available"}: ${m[3]}${m[5] ? ` and ${m[5]} more` : ""}.`],
  [/^Xem danh sách ([\d.]+) tòa nhà$/, "View the $1 buildings"],
  [/^Đường (.+) thuộc những phường nào sau sáp nhập 2026\?$/, "Which wards does $1 Street belong to after the 2026 merger?"],
  [/^Tổng chi phí thuê văn phòng đường (.+) gồm những khoản nào\?$/, "What does the total cost of renting on $1 Street include?"],
  [/^Tiền thuê net (.+) USD\/m² \(trung vị (\d+) USD\/m²\)(?:, phí quản lý (.+) USD\/m²)?, VAT 10% trên hai khoản này, phí gửi xe, và điện lạnh hoặc ngoài giờ tùy tòa nhà\.$/,
    m => `Net rent ${m[1]} USD/m² (median ${m[2]} USD/m²)${m[3] ? `, management fee ${m[3]} USD/m²` : ""}, 10% VAT on both, parking, and air-conditioning or overtime depending on the building.`],
  [/^Đường (.+) trong giỏ hàng VietOffice$/, "$1 Street in the VietOffice portfolio"],
  [/^— ([\d.]+) Tòa Nhà$/, "— $1 Buildings"],
  [/^Văn phòng cho thuê (.+) \((\d+) tòa\)$/, m => `Offices for lease in ${enTok(m[1])} (${m[2]} bldgs)`],
  [/^Phường .+ \(.+, \d+ tòa\)\.$/, m => enTok(m[0]).replace(/(\d+) tòa\)/g, "$1 bldgs)")],
  [/^[Đđ]ường (.{2,40})$/, m => `${m[1]} Street`],
  [/^(\d+) tòa$/, "$1 bldgs"], [/^\((\d+) tòa\)\.?$/, "($1 bldgs)"], [/^(\d+) tòa nhà$/, "$1 buildings"],
  [/^Từ ([\d.]+) USD\/m²$/, "From $1 USD/m²"], [/^(\d+) tòa · Từ ([\d.]+) USD\/m²$/, "$1 bldgs · from $2 USD/m²"],
  [/^(\d+) tòa · ([\d.]+) ?– ?([\d.]+) USD\/m²$/, "$1 bldgs · $2–$3 USD/m²"], [/^([\d.]+) ?– ?([\d.]+) USD\/m²$/, "$1–$2 USD/m²"],
  [/^Mở (\d+) tòa nhà tại phường này$/, "Open all $1 buildings in this ward"], [/^Sàn: (.+)$/, "Floor: $1"],
  [/^\+([\d.]+)\$ PQL$/, "+$1$ mgmt fee"], [/^(\d+) PHÚT ĐỌC$/, "$1 MIN READ"], [/^(\d+) phút đọc$/, "$1 min read"], [/^(\d+) PHÚT$/, "$1 MIN"],
  [/^Trang (\d+) \/ (\d+) · Hiển thị (\d+)–(\d+) trong (\d+) tòa nhà$/, "Page $1 / $2 · Showing $3–$4 of $5 buildings"],
  [/^Dữ liệu giỏ hàng cập nhật ngày (.+)$/, "Listings updated $1"], [/^Thêm (.+) vào so sánh$/, "Add $1 to comparison"],
  [/^Hình ảnh thực tế #(\d+)$/, "Photo #$1"], [/^Ảnh (\d+)$/, "Photo $1"], [/^Khoảng (\d+)–(\d+) người$/, "About $1–$2 staff"],
  [/^Mặt đứng (.+)$/, m => `${m[1]} façade`], [/^Hướng (.+)$/, m => `Facing ${EN_DIR[m[1]] || m[1]}`],
  [/^(Bắc|Nam|Đông|Tây|Đông Bắc|Đông Nam|Tây Bắc|Tây Nam) · (\d+) tầng$/, m => `${EN_DIR[m[1]]} · ${m[2]} floors`],
  [/^(\d+) tầng cao · (\d+) tầng hầm$/, "$1 floors · $2 basements"], [/^(\d+) tầng cao$/, "$1 floors"],
  [/^Danh sách (\d+) tòa nhà (?:văn phòng )?tại (.+)$/, m => `${m[1]} office buildings in ${enTok(m[2])}`],
  [/^Chỉ số thị trường (.+) · Dữ liệu thực$/, m => `${enTok(m[1])} market snapshot · live data`],
  [/^Khung chi phí theo phân hạng tại (.+)$/, m => `Cost range by grade in ${enTok(m[1])}`],
  [/^Mặt bằng giá thuê theo Phường mới (.+)$/, m => `Rent levels by new ward · ${enTok(m[1])}`],
  [/^Phân bổ đơn giá thực tế · (.+)$/, m => `Actual rent distribution · ${enTok(m[1])}`],
  [/^Tham chiếu ngân sách thực tế (.+)$/, m => `Budget reference · ${enTok(m[1])}`],
  [/^Cẩm nang thuê văn phòng (.+)$/, m => `Office leasing guide · ${enTok(m[1])}`],
  [/^Khu vực lân cận (.+)$/, m => `Nearby areas · ${enTok(m[1])}`],
  [/^(\d+) Tiểu khu Phường mới trọng điểm tại (.+)$/, m => `${m[1]} key new wards in ${enTok(m[2])}`],
  [/^Tổng chi phí thuê thực tế tại (.+) gồm những khoản nào\?$/, m => `What does the total cost of renting in ${enTok(m[1])} include?`],
  [/^(.+) sau sáp nhập (\d+) gồm những Phường mới trọng điểm nào\?$/, m => `Which key new wards make up ${enTok(m[1])} after the ${m[2]} merger?`],
  [/^(\d+) tòa nhà lân cận (.+)$/, "$1 buildings near $2"], [/^Tổng quan phân khúc · (.+)$/, m => `Segment overview · ${enTok(m[1])}`],
  [/^Hồ sơ khu vực · (.+)$/, m => `Area profile · ${enTok(m[1])}`], [/^Nguồn cung thực tế tại (.+)$/, m => `Actual supply in ${enTok(m[1])}`],
  [/^Văn Phòng (Hạng [ABC]|Giá Rẻ|Trọn Gói) —$/, m => `${enTok(m[1].replace("Giá Rẻ", "Giá rẻ").replace("Trọn Gói", "Trọn gói"))} Offices —`],
  [/^Tòa Nhà Nguyên Căn —$/, "Whole Buildings —"], [/^— ([\d.]+) Tòa Nhà Thực Tế$/, "— $1 Verified Buildings"], [/^([\d.]+) Tòa Nhà$/, "$1 Buildings"],
  [/^Văn Phòng Cho Thuê$/, "Offices for Lease in"], [/^Nhận báo giá (.+)$/, m => `Get a quote · ${m[1]}`],
  [/^Giá trung vị (\d+) USD\/m²\/tháng$/, "Median $1 USD/m²/month"], [/^Trung vị (\d+)\$$/, "Median $1$"],
  [/^Giá chào thuê \/ m² \(trung vị (\d+) USD\)$/, "Asking rent / m² (median $1 USD)"],
  [/^Khám phá toàn bộ ([\d.]+) tòa nhà TP\.HCM$/, "Explore all $1 HCMC buildings"], [/^Xem thêm (\d+) tòa nhà tiêu biểu$/, "Show $1 more featured buildings"],
  [/^Xem đủ (\d+) bài nghiên cứu →$/, "All $1 articles →"], [/^Nhận bảng so sánh (\d+) tòa miễn phí$/, "Get a free $1-building comparison"],
  [/^Nhận tư vấn trong (\d+) phút$/, "Get advice within $1 minutes"], [/^Tư vấn riêng 1–1 · Phản hồi trong (\d+) phút$/, "1-on-1 advisory · reply within $1 minutes"],
  [/^Thời gian đọc: (\d+) phút$/, "Reading time: $1 min"], [/^Cập nhật: Tháng (\d+)\/(\d+)$/, "Updated: $1/$2"],
  [/^Trọn bộ (\d+) tòa (.+)$/, m => `All ${m[1]} buildings in ${enTok(m[2])}`], [/^Dưới (\d+) USD\/m²$/, "Under $1 USD/m²"], [/^Trên (\d+) USD\/m²$/, "Over $1 USD/m²"],
  [/^Tất cả (\d+) Quận$/, "All $1 districts"], [/^(\d+) Phường$/, "$1 wards"], [/^(\d+) Quận trọng điểm$/, "$1 key districts"], [/^Bản đồ Phường mới (\d+)$/, "$1 new ward map"],
  [/^(\d+) tòa hạng sang · (.+)$/, "$1 premium bldgs · $2"], [/^(\d+) tòa trung tâm · (.+)$/, "$1 central bldgs · $2"],
  [/^(\d+) tòa tối ưu chi phí · Từ (\d+) USD\/m²$/, "$1 cost-efficient bldgs · from $2 USD/m²"], [/^(\d+) tòa trọn gói · Vào làm việc ngay$/, "$1 serviced bldgs · move-in ready"],
  [/^(\d+) tòa độc lập · Từ ([\d.]+) USD\/tháng$/, "$1 standalone bldgs · from $2 USD/month"],
  [/^Từ ([\d.]+)đ \/ tháng · Trụ sở Quận (\d+), (\d+)$/, "From $1 VND / month · Address in District $2, $3"],
  [/^Hệ thống ([\d.]+) tòa nhà đối tác$/, "Network of $1 partner buildings"],
  [/^© (\d+) Công Ty TNHH Đầu Tư Phát Triển VietOffice · MST: (\d+)\. Bảo lưu mọi quyền\.$/, "© $1 VietOffice Investment & Development Co., Ltd · Tax ID: $2. All rights reserved."],
  [/^Đơn vị đại diện khách thuê văn phòng chuyên nghiệp tại TP\. Hồ Chí Minh từ (\d+)\.$/, "Professional tenant representation in Ho Chi Minh City since $1."],
  [/^Email: (\S+) · Giờ làm việc: (.+)$/, "Email: $1 · Office hours: $2"], [/^(\d\d:\d\d – \d\d:\d\d), thứ Hai – thứ Sáu$/, "$1, Monday – Friday"],
  [/^Dữ liệu thực tế từ ([\d.]+) cao ốc tại (\d+) Quận TP\.HCM — .+$/, "Live data from $1 buildings across $2 HCMC districts — open any district or 2026 new ward to see every listing and price."],
  [/^Số liệu thực tế đồng bộ trực tiếp từ giỏ hàng ([\d.]+) tòa nhà VietOffice\.$/, "Figures synced directly from VietOffice's $1-building portfolio."],
  [/^Khu vực Phường mới (\d+) phủ khắp (\d+) Quận TP\.HCM, đối chiếu chuẩn Nghị quyết (\d+)\.$/, "$1 new wards across $2 HCMC districts, mapped to Resolution $3."],
  [/^Gửi bảng so sánh tổng chi phí thực tế từ (\d+)–(\d+) tòa nhà sát tiêu chí doanh nghiệp\.$/, "A total-cost comparison of $1–$2 buildings that fit your criteria."],
  [/^(\d+) Phường trọng điểm lõi · Tra cứu đủ (\d+) Phường mới bên dưới$/, "$1 core wards · look up all $2 new wards below"],
  [/^Tra cứu chuyển đổi Phường cũ sang (\d+) Phường mới (\d+)$/, "Convert a former ward to the $1 new wards ($2)"],
  [/^Địa giới hành chính TP\.HCM (\d+) · Nghị quyết (.+)$/, "HCMC $1 administrative boundaries · Resolution $2"],
  [/^Cao ốc biểu tượng quốc tế tại lõi tài chính .+$/, "Landmark international towers in the financial core of District 1, District 3 and Thu Thiem for multinationals."],
  [/^Diện tích linh hoạt (\d+)–(\d+) m² .+$/, "Flexible $1–$2 m² units that help SMEs keep a tight budget."],
  [/^VietOffice kết nối trực tiếp ([\d.]+) cao ốc .+$/, "VietOffice works directly with $1 Grade A, B and C buildings, serviced offices, whole buildings, virtual offices and co-working spaces in HCMC. Every recommendation is based on real availability and transparent running costs."],
  [/^Chuyên viên phụ trách từng Quận sẽ tổng hợp (\d+) tòa nhà .+$/, "Your district specialist will shortlist the $1 best-matching buildings with available space and a monthly cost estimate."],
  [/^Lập bảng so sánh (\d+)–(\d+) tòa nhà tối ưu$/, "Shortlist the best $1–$2 buildings"],
  [/^Xác định quy mô nhân sự, .+ (\d+) phút trao đổi\.$/, "Define headcount, departments, total budget and move date in a $1-minute call."],
  [/^Nhu cầu dự kiến \(VD: (.+)\)$/, "Your needs (e.g. District 1, ~200 m², 25–35 USD/m²)"], [/^Khu vực cần tìm \(VD: .+\)$/, "Preferred area (e.g. Saigon Ward, 200 m²)"],
  [/^(\d+) · Giỏ hàng thực tế ([\d.]+) tòa nhà$/, "$1 · Live portfolio of $2 buildings"],
  [/^(\d+) · Giỏ hàng (.+) cập nhật đầy đủ$/, m => `${m[1]} · Full ${enTok(m[2])} listings`],
  [/^(\d+) · Giỏ hàng xác thực tại (.+)$/, m => `${m[1]} · Verified listings in ${enTok(m[2])}`],
  [/^(\d+) · Liên kết khu vực lân cận (.+)$/, m => `${m[1]} · Neighbouring areas of ${enTok(m[2])}`],
  [/^Tầng 6, Rosana Tower, 60 Nguyễn Đình Chiểu, (?:P(?:hường|\.) Tân Định, )?Quận 1, TP\.HCM( ·)?$/, m => `6th Floor, Rosana Tower, 60 Nguyen Dinh Chieu, Tan Dinh Ward, District 1, HCMC${m[1] || ""}`],
  [/^(.+) · TP\. Hồ Chí Minh$/, m => `${enText(m[1]) || enTok(m[1])} · Ho Chi Minh City`],
  [/^(V|v)ăn phòng cho thuê (.+)$/, m => `${m[1] === "V" ? "Offices" : "offices"} for lease in ${enTok(m[2])}`],
  [/^Đội Tư Vấn (.+)$/, m => `${enTok(m[1])} advisory team`], [/^· Phản hồi (\d+)'$/, "· Replies in $1 min"],
  [/^(\d+) · (.+)$/, m => `${m[1]} · ${enText(m[2]) || m[2]}`],
  [/^Văn phòng cho thuê (.+?)(?: \((\d+) tòa\))?$/, m => `Offices in ${enTok(m[1])}${m[2] ? ` (${m[2]} bldgs)` : ""}`],
  [/^(.+) \((\d+) tòa · từ (\d+)\$\)$/, m => `${enTok(m[1])} (${m[2]} bldgs · from ${m[3]}$)`],
  [/^(.+) \((\d+) tòa\)$/, m => `${enTok(m[1])} (${m[2]} bldgs)`],
  [/^(.{2,40}) \(([^()]*\d[^()]*)\)$/, m => `${enTok(m[1])} (${enTok(m[2]).replace(" · ", " · ")})`],
  [/^(.{2,40}) · (Hạng [ABC]|Nguyên căn)$/, m => `${enTok(m[1])} · ${enTok(m[2])}`],
  [/^Văn phòng (.{2,30})$/, m => `${enTok(m[1])} offices`], [/^(Quận \d+|Phường .{2,25})$/, m => enTok(m[1])],
  [/^Giá thuê chỉ là một dòng\. Ở ba tòa bên cạnh, phí quản lý cộng thêm (.+) USD\/m² mỗi tháng\.$/, "Rent is only one line. At the three buildings shown, management fees add $1 USD/m² a month."],
  [/^Theo giá chào trên VietOffice ngày (.+)\. Bảng gửi quý khách có thêm VAT, phí ngoài giờ, bãi xe và tiền cọc của từng tòa\.$/, "Based on VietOffice asking rents on $1. The sheet we send also covers VAT, overtime charges, parking and deposit for each building."],
  [/^(\d+) quận khác$/, "$1 more districts"], [/^Giỏ hàng ([\d.]+) tòa nhà$/, "Portfolio of $1 buildings"],
  [/^(\d+) tòa · Từ ([\d.]+) USD\/tháng$/, "$1 bldgs · from $2 USD/month"], [/^(\d+) tòa · Vào làm trong ngày$/, "$1 bldgs · move in the same day"],
  [/^([\d.]+) USD\/m²$/, "$1 USD/m²"],
  [/^Tính theo đơn giá thật của (.+): (.+), phí quản lý (.+), VAT 10% và phí gửi xe\.$/, "Calculated from the real rates of $1: $2, management fee $3, 10% VAT and parking."],
  [/^Đội tư vấn (.+) · (.+)$/, m => `${enTok(m[1])} advisory team · ${enTok(m[2])}`],
  [/^Phí quản lý (.+) · (.+)$/, "Mgmt fee $1 · $2"],
  [/^Đã nhận lịch khảo sát (.+)\. Chuyên viên gọi xác nhận trong 15 phút giờ làm việc\.$/, "Viewing request for $1 received. A specialist will call to confirm within 15 minutes in office hours."],
  [/^(Hạng [ABC]|Nguyên căn) · (.+)$/, m => `${enTok(m[1])} · ${enTok(m[2])}`],
  [/^Theo dữ liệu VietOffice ngày (.+)\. Hồ sơ gửi quý khách có thêm giờ điều hòa, phí ngoài giờ, bãi xe và tiền cọc của từng tòa\.$/, "Based on VietOffice data as of $1. The dossiers we send also cover air-conditioning hours, overtime charges, parking and deposit for each building."],
  [/^(\d+) tầng · (\d+) hầm$/, "$1 floors · $2 basements"],
  [/^Giá chào (.+) · phí quản lý (.+)$/, "Asking $1 · management fee $2"],
  [/^(Xe máy|Ô tô) \((đã bao gồm|chưa có giá|(\d+) USD\/xe)\)$/, m => `${m[1] === "Xe máy" ? "Motorbikes" : "Cars"} (${m[2] === "đã bao gồm" ? "included" : m[2] === "chưa có giá" ? "no price yet" : m[3] + " USD each"})`],
  [/^(\d+) tầng · (\d+) hầm · (.+)$/, m => `${m[1]} floors · ${m[2]} basements · ${enTok(m[3])}`],
  [/^Còn (\d+) vị trí$/, m => Number(m[1]) === 1 ? "1 slot left" : `${m[1]} slots left`],
  [/^Đã chọn (\d+)\/4 tòa$/, "$1/4 selected"],
  [/^Tìm thấy (\d+) tòa nhà$/, m => Number(m[1]) === 1 ? "1 building found" : `${m[1]} buildings found`],
  [/^Trung vị (\d+) USD\/m²$/, "Median $1 USD/m²"],
  [/^(.+) trong giỏ hàng VietOffice$/, m => `${enTok(m[1])} in the VietOffice portfolio`],
  [/^Giỏ hàng (.+)$/, m => `${enTok(m[1])} listings`],
  [/^Năm khoản: tiền thuê net \((.+) USD\/m²\), phí quản lý \((.+) USD\/m²\), VAT 10% trên hai khoản này, phí gửi xe, và điện lạnh hoặc ngoài giờ tùy tòa nhà\.$/, "Five items: net rent ($1 USD/m²), management fee ($2 USD/m²), 10% VAT on both, parking, and air-conditioning or overtime depending on the building."]
];

function enText(t) {
  if (EN_DICT[t] != null) return EN_DICT[t];
  for (const [re, rep] of EN_RULES) {
    const m = t.match(re);
    if (m) return typeof rep === "function" ? rep(m) : t.replace(re, rep);
  }
  return null;
}

const EN_ORIG = new Map();   // node → bản tiếng Việt gốc (để chuyển lại)
let enBusy = false;
function enTranslateNode(n) {
  const raw = n.nodeValue;
  const t = raw.replace(/\s+/g, " ").trim();
  if (!t || !/[À-ỹĐđ]|[a-z]{3}/.test(t)) return;
  const out = enText(t);
  if (out == null || out === t) return;
  if (!EN_ORIG.has(n)) EN_ORIG.set(n, raw);
  n.nodeValue = raw.replace(t, out);
}
function enTranslateAttrs(el) {
  ["placeholder", "aria-label", "title"].forEach(a => {
    const v = el.getAttribute && el.getAttribute(a);
    if (!v) return;
    const out = enText(v.trim());
    if (out != null && out !== v) { el.setAttribute("data-vi-" + a, el.getAttribute("data-vi-" + a) || v); el.setAttribute(a, out); }
  });
}
function enTranslateTree(root) {
  if (!root || currentLang !== "en") return;
  enBusy = true;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentElement && n.parentElement.closest("script, style, .vo-rich-body, .prop-title, .pdp-h1, .cmp-th-name, .cmp-pick-name, .prop-addr, .pdp-addr-line, .ed-lead, .jexc, #hero-h1, #hero-lead, #hero-eyebrow, [data-no-en]") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  let n; while ((n = w.nextNode())) enTranslateNode(n);
  if (root.querySelectorAll) [root, ...root.querySelectorAll("[placeholder], [aria-label], [title]")].forEach(enTranslateAttrs);
  enBusy = false;
}
function enRestore() {
  EN_ORIG.forEach((v, n) => { n.nodeValue = v; });
  EN_ORIG.clear();
  document.querySelectorAll("[data-vi-placeholder], [data-vi-aria-label], [data-vi-title]").forEach(el => {
    ["placeholder", "aria-label", "title"].forEach(a => { const v = el.getAttribute("data-vi-" + a); if (v) { el.setAttribute(a, v); el.removeAttribute("data-vi-" + a); } });
  });
}
const enObserver = new MutationObserver(muts => {
  if (enBusy || currentLang !== "en") return;
  const roots = new Set();
  muts.forEach(m => { if (m.type === "childList") m.addedNodes.forEach(x => roots.add(x.nodeType === 3 ? x.parentElement : x)); else if (m.target) roots.add(m.target.nodeType === 3 ? m.target.parentElement : m.target); });
  roots.forEach(r => r && r.isConnected && enTranslateTree(r));
});
function applyLangChrome(lang) {
  const note = document.getElementById("en-note");
  if (note) note.hidden = lang !== "en";
  if (lang === "en") {
    enTranslateTree(document.body);
    enObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
  } else {
    enObserver.disconnect();
    enRestore();
  }
}


function switchLang(lang) {
  currentLang = lang;
  try { localStorage.setItem("vo_lang", lang); } catch (e) {}
  document.documentElement.lang = lang === "en" ? "en" : "vi";
  document.querySelectorAll("[data-lang]").forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
  applyI18n(lang);
  applyLangChrome(lang);
}

function applyI18n(lang) {
  if (currentRoute.type !== "home") return;
  const h1 = document.getElementById("hero-h1");
  const ey = document.getElementById("hero-eyebrow");
  const ld = document.getElementById("hero-lead");
  if (!h1) return;
  if (lang === "en") {
    ey.textContent = "VietOffice · Office for lease, Ho Chi Minh City";
    h1.textContent = "Offices in Ho Chi Minh City, chosen with a full understanding of each building.";
    ld.textContent = `VietOffice keeps a real dossier on ${fmtNum(DB.stats.totalBuildings)} buildings, from owner, floor plates and orientation to terms and cost, so we can send you five options worth visiting.`;
  } else {
    ey.textContent = "VietOffice · Cho thuê văn phòng TP.HCM";
    h1.textContent = "Văn phòng TP.HCM, chọn khi đã hiểu trọn từng tòa nhà.";
    ld.textContent = `VietOffice giữ hồ sơ thật của ${fmtNum(DB.stats.totalBuildings)} tòa nhà, từ chủ đầu tư, mặt sàn, hướng tòa tới điều khoản và chi phí, để gửi quý khách năm lựa chọn đáng đến xem.`;
  }
}

function updateFloatingDockVisibility() {
  const dock = document.getElementById("floating-concierge");
  if (!dock) return;
  dock.classList.toggle("is-visible", window.scrollY > 320 || compareIds.length > 0);
}

function syncDemoBarHeight() {
  const bar = document.getElementById("demo-switcher-bar");
  const h = (bar && getComputedStyle(bar).display !== "none") ? bar.offsetHeight : 0;
  document.documentElement.style.setProperty("--demo-bar-h", `${h}px`);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("demo-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3600);
}

document.addEventListener("click", function(e) {
  const a = e.target.closest("a[href]");
  if (!a) return;
  const href = a.getAttribute("href") || "";
  if (href.startsWith("tel:") || href.startsWith("mailto:") || a.getAttribute("target") === "_blank") return;
  if (href.startsWith("https://vietoffice.vn/") || href === "https://vietoffice.vn") {
    e.preventDefault();
    if (!isKnownSlug(href)) { window.open(href, "_blank", "noopener"); return; }
    navigateSlug(href);
  }
});

window.addEventListener("popstate", () => {
  const slug = hashSlug();
  if (slug.toLowerCase() !== currentRoute.slug) navigateSlug(slug, { fromHistory: true });
});
window.addEventListener("hashchange", () => {
  const slug = hashSlug();
  if (slug.toLowerCase() !== currentRoute.slug) navigateSlug(slug, { fromHistory: true });
});

window.addEventListener("scroll", updateFloatingDockVisibility, { passive: true });
window.addEventListener("resize", syncDemoBarHeight);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    const cm = document.getElementById("compare-modal");
    if (cm && cm.classList.contains("open") && cmpPickerOpen && compareIds.length > 0) {
      toggleComparePicker(false);
      return;
    }
    closeCompareModal(); closeScopeModal(); closeMobNav();
  }
});

if (location.search.includes("demo=1")) document.body.classList.remove("prod-mode");

const initSlug = hashSlug();
navigateSlug(initSlug || "", { replace: true, keepDom: !initSlug && !!document.querySelector("#vo-app-stage h1") });
try { if (localStorage.getItem("vo_lang") === "en") switchLang("en"); } catch (e) {}
syncDemoBarHeight();
