// 모든 페이지가 함께 쓰는 상단 메뉴.
// 사용법: <body> 맨 앞에 <script src="(상대경로)/assets/site-nav.js" data-root="(상대경로)" data-page="메뉴 id"></script>
// 메뉴를 고칠 때는 아래 MENU만 바꾸면 모든 페이지에 반영됩니다.
(function () {
  const MENU = [
    { id: "about",     label: "소개",           href: "index.html#about" },
    { id: "works",     label: "작품",           href: "index.html#works" },
    { id: "game",      label: "🎅 벽돌깨기",     href: "my-arcade/game.html" },
    { id: "home-3d",   label: "🏮 3D 우리 집",   href: "3D/zen_hanji_interior.html" },
    { id: "guestbook", label: "방명록",         href: "index.html#guestbook" },
    { id: "intro",     label: "자기소개",       href: "first-test/intro.html" }
  ];

  const me = document.currentScript;
  const root = me.dataset.root || "";
  const page = me.dataset.page || "";

  const bar = document.createElement("div");
  bar.className = "site-bar";
  bar.setAttribute("role", "banner");

  const logo = document.createElement("a");
  logo.className = "site-logo";
  logo.href = root + "index.html";
  logo.innerHTML = '🌱<span class="long"> 나의 <span>작품 노트</span></span>';
  bar.appendChild(logo);

  const nav = document.createElement("div");
  nav.className = "site-menu";
  nav.setAttribute("role", "navigation");
  nav.setAttribute("aria-label", "사이트 메뉴");
  const ul = document.createElement("ul");
  MENU.forEach(m => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = root + m.href;
    a.textContent = m.label;
    if (m.id === page) a.setAttribute("aria-current", "page");
    li.appendChild(a);
    ul.appendChild(li);
  });
  nav.appendChild(ul);
  bar.appendChild(nav);

  me.replaceWith(bar);
})();
