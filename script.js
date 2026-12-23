// ── 작품 목록: 파일 이름이나 설명을 바꾸려면 여기만 고치면 됩니다 ──
const WORKS = [
  {
    id: "game",
    title: "크리스마스 벽돌깨기",
    kind: "🎮 2D 게임",
    emoji: "🎅",
    thumb: "t-game",
    href: "my-arcade/game.html",
    desc: "산타 할아버지가 눈덩이를 던져 선물 상자를 깨면, 선물이 주머니로 쏙 들어가요. 스테이지가 오를수록 빨라집니다.",
    meta: ["← → / 마우스", "스페이스 발사", "최고 점수 저장"]
  },
  {
    id: "home-3d",
    title: "젠 한지 3D 우리 집",
    kind: "🏠 3D 인테리어",
    emoji: "🏮",
    thumb: "t-home",
    href: "3D/zen_hanji_interior.html",
    desc: "한지 창호로 꾸민 아파트 3D 모형. 인형 보리가 방마다 청소·TV·숙제·잠 같은 집안일을 하고, 가구에 마우스를 올리면 디자이너가 고른 브랜드 제품과 가격이 보여요.",
    meta: ["three.js", "보리의 집안일", "브랜드 가구 셀렉션", "밤 조명 모드"]
  }
];

// 카드 그리기
const cardsEl = document.getElementById("cards");
const workSelect = document.getElementById("gb-work");
WORKS.forEach((w, i) => {
  const a = document.createElement("a");
  a.className = "card";
  a.style.setProperty("--i", i); // 나타나는 순서
  a.href = w.href;
  a.innerHTML = `
    <div class="thumb ${w.thumb}">
      <span class="kind"></span>
      <span class="emoji" aria-hidden="true">${w.emoji}</span>
    </div>
    <div class="card-body">
      <h3></h3>
      <p></p>
      <ul class="meta"></ul>
      <span class="open">열어 보기 →<span class="file"></span></span>
    </div>`;
  a.querySelector(".kind").textContent = w.kind;
  a.querySelector("h3").textContent = w.title;
  a.querySelector("p").textContent = w.desc;
  a.querySelector(".file").textContent = w.href;
  const ul = a.querySelector(".meta");
  w.meta.forEach(m => { const li = document.createElement("li"); li.textContent = m; ul.appendChild(li); });
  cardsEl.appendChild(a);

  const opt = document.createElement("option");
  opt.value = w.id; opt.textContent = w.title;
  workSelect.appendChild(opt);
});

// ── 방명록 (localStorage) ──
const KEY = "portfolio-guestbook";
const form = document.getElementById("gb-form");
const nameEl = document.getElementById("gb-name");
const msgEl = document.getElementById("gb-msg");
const countEl = document.getElementById("gb-count");
const listEl = document.getElementById("entries");
const totalEl = document.getElementById("gb-total");

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function save(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { alert("저장 공간을 사용할 수 없어요 (시크릿 모드일 수 있어요)."); }
}
function fmt(ts) {
  return new Date(ts).toLocaleString("ko-KR", { month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
function render() {
  const list = load();
  totalEl.textContent = list.length + "개";
  listEl.innerHTML = "";
  if (!list.length) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "아직 남겨진 글이 없어요. 첫 번째 방명록을 남겨 주세요!";
    listEl.appendChild(li);
    return;
  }
  list.slice().reverse().forEach(e => {
    const li = document.createElement("li");
    li.className = "entry";
    const top = document.createElement("div");
    top.className = "entry-top";
    const n = document.createElement("span"); n.className = "entry-name"; n.textContent = e.name;
    top.appendChild(n);
    const work = WORKS.find(w => w.id === e.work);
    if (work) { const t = document.createElement("span"); t.className = "entry-work"; t.textContent = work.emoji + " " + work.title; top.appendChild(t); }
    const d = document.createElement("span"); d.className = "entry-date"; d.textContent = fmt(e.ts);
    top.appendChild(d);
    const del = document.createElement("button");
    del.type = "button"; del.className = "entry-del"; del.textContent = "삭제";
    del.setAttribute("aria-label", e.name + "님의 글 삭제");
    del.addEventListener("click", () => {
      if (!confirm("이 글을 삭제할까요?")) return;
      save(load().filter(x => x.ts !== e.ts));
      render();
    });
    top.appendChild(del);
    const m = document.createElement("p"); m.className = "entry-msg"; m.textContent = e.msg;
    li.append(top, m);
    listEl.appendChild(li);
  });
}

msgEl.addEventListener("input", () => { countEl.textContent = msgEl.value.length; });
form.addEventListener("submit", ev => {
  ev.preventDefault();
  const name = nameEl.value.trim();
  const msg = msgEl.value.trim();
  if (!name) { nameEl.focus(); nameEl.placeholder = "닉네임을 적어 주세요"; return; }
  if (!msg) { msgEl.focus(); msgEl.placeholder = "소감을 한 줄이라도 적어 주세요"; return; }
  const list = load();
  list.push({ name, msg, work: workSelect.value, ts: Date.now() });
  save(list);
  msgEl.value = ""; countEl.textContent = "0";
  render();
});

render();
