const initialGames = [
  {
    name: "모두의 마블",
    tag: "파티 / 전략",
    image: "img/다운로드.jpg",
    short: "익숙한 주사위와 부동산 게임, 친구와 함께 즐거운 경쟁!",
    detail:
      "모두의 마블은 다양한 도시와 랜드마크를 사고 팔며 부를 축적하는 한국의 국민 보드게임입니다. 주사위를 굴려 전 세계를 여행하며, 땅을 사고 건물을 지어 다른 플레이어로부터 통행료를 받아 승리점을 얻습니다. 전략적 플레이와 행운, 협상, 역전이 동시에 일어나며 빠르고 긴장감 넘치는 재미를 선사합니다.",
    detailImage: "img/다운로드.png",
    players: "2~4인",
    playTime: "30~60분",
    age: "8세 이상",
    playSteps: [
      "플레이어는 순서대로 주사위를 굴려 이동합니다.",
      "도착한 칸의 도시를 구매하거나 통행료를 지불합니다.",
      "랜드마크/건물 업그레이드로 수익을 높입니다.",
      "아이템 카드와 특수 칸을 활용해 판세를 바꿉니다.",
      "상대를 파산시키거나 가장 많은 자산을 가진 플레이어가 승리합니다."
    ],
    components: [
      { name: "게임 보드", desc: "도시, 이벤트, 랜드마크 칸이 있는 메인 판입니다." },
      { name: "주사위", desc: "이동 거리와 변수 상황을 결정하는 핵심 소품입니다." },
      { name: "말(피규어)", desc: "각 플레이어의 위치를 표시합니다." },
      { name: "머니/카드", desc: "자산 관리 및 특수 효과 사용에 활용됩니다." }
    ]
  },
  {
    name: "할리갈리",
    tag: "순발력 / 파티",
    image: "img/다운로드 (1).jpg",
    short: "종소리와 함께 펼쳐지는 속도의 승부!",
    detail:
      "할리갈리는 과일이 5개가 되면 종을 먼저 치는 반사신경 게임입니다. 빠른 판단력과 관찰력, 손놀림이 중요한 파티게임으로 간단하지만 중독성 있는 재미가 있습니다.",
    detailImage: "img/다운로드 (1).jpg",
    players: "2~6인",
    playTime: "10~20분",
    age: "6세 이상",
    playSteps: [
      "각자 카드 더미를 섞어 앞면이 보이지 않게 둡니다.",
      "순서대로 카드 1장씩 중앙에 공개합니다.",
      "보이는 과일 합이 정확히 5개가 되면 종을 칩니다.",
      "가장 먼저 종을 친 플레이어가 공개된 카드를 가져갑니다.",
      "카드를 모두 모으거나 마지막까지 남은 플레이어가 승리합니다."
    ],
    components: [
      { name: "과일 카드", desc: "과일 종류와 개수가 표시된 핵심 카드입니다." },
      { name: "벨(종)", desc: "조건 충족 시 빠르게 눌러야 하는 소품입니다." },
      { name: "개인 카드 더미", desc: "각 플레이어가 번갈아 공개하는 카드 뭉치입니다." },
      { name: "중앙 공개 공간", desc: "카드가 모여 상황 판단이 이뤄지는 영역입니다." }
    ]
  },
  {
    name: "루미큐브",
    tag: "전략 / 숫자",
    image: "img/다운로드 (2).jpg",
    short: "수치 조합과 머리싸움, 색다른 디펜스 전략!",
    detail:
      "루미큐브는 타일을 숫자와 색상별로 조합하여 자신의 타일을 먼저 모두 내려놓는 전략 게임입니다. 조합의 창의력과 다른 플레이어의 움직임을 예측하는 두뇌 싸움이 핵심입니다.",
    detailImage: "img/다운로드 (2).jpg",
    players: "2~4인",
    playTime: "20~40분",
    age: "8세 이상",
    playSteps: [
      "각자 타일을 받아 개인 거치대에 정리합니다.",
      "첫 턴에는 일정 점수 이상의 조합을 내려놓아 시작합니다.",
      "같은 숫자 다른 색(그룹) 또는 연속 숫자 같은 색(런)을 만듭니다.",
      "기존 조합을 재배치해 자신의 타일을 추가할 수 있습니다.",
      "손패 타일을 먼저 모두 소진하면 승리합니다."
    ],
    components: [
      { name: "숫자 타일", desc: "숫자와 색이 조합된 기본 소품입니다." },
      { name: "조커 타일", desc: "어떤 숫자/색으로도 대체 가능한 특수 타일입니다." },
      { name: "거치대", desc: "내 타일을 숨기고 정렬하는 개인 보드입니다." },
      { name: "테이블 중앙 영역", desc: "모든 조합이 쌓이고 재배치되는 공간입니다." }
    ]
  },
  {
    name: "스플렌더",
    tag: "전략 / 경제",
    image: "img/다운로드.png",
    short: "보석 상인이 되어 최고의 부자가 되어 보세요!",
    detail:
      "스플렌더는 자원을 모아 카드를 사고 귀족을 유치하는 엔진 빌딩 전략게임입니다. 간단한 룰이지만 자원 운영과 견제, 발전 등 다양한 전략이 가능해, 한 번에 끝나지 않는 매력을 자랑합니다.",
    detailImage: "img/다운로드.jpg",
    players: "2~4인",
    playTime: "30분 내외",
    age: "10세 이상",
    playSteps: [
      "턴마다 보석 토큰을 가져가거나 카드 구매/예약 중 하나를 선택합니다.",
      "개발 카드를 구매하면 영구 할인 자원을 확보합니다.",
      "할인을 쌓아 더 높은 점수 카드에 접근합니다.",
      "조건 충족 시 귀족 타일이 자동 방문해 추가 점수를 얻습니다.",
      "승점 15점 이상을 먼저 달성하면 게임 종료 후 승자를 가립니다."
    ],
    components: [
      { name: "보석 토큰", desc: "카드 구매에 사용하는 기본 자원입니다." },
      { name: "개발 카드", desc: "점수와 영구 할인을 제공하는 핵심 카드입니다." },
      { name: "귀족 타일", desc: "특정 조건을 만족하면 점수를 제공하는 목표 타일입니다." },
      { name: "골드(조커) 토큰", desc: "예약과 대체 지불에 사용하는 특수 자원입니다." }
    ]
  }
];

const STORAGE_KEY = "boardflix_games_v1";
const ADMIN_ACCESS_CODE = "2380";

function withId(game) {
  return {
    ...game,
    id: game.id || crypto.randomUUID(),
    isNew: Boolean(game.isNew),
    isFavorite: Boolean(game.isFavorite)
  };
}

function loadGames() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return initialGames.map(withId);
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return initialGames.map(withId);
    return parsed.map(withId);
  } catch {
    return initialGames.map(withId);
  }
}

const cardRow = document.getElementById("card-row");
const detailView = document.getElementById("detail-view");
const homeView = document.getElementById("home-view");
const adminView = document.getElementById("admin-view");
const heroTitle = document.getElementById("hero-title");
const heroDesc = document.getElementById("hero-desc");
const hero = document.getElementById("hero");
const menuToggle = document.getElementById("menu-toggle");
const sideRail = document.getElementById("side-rail");
const rowButtons = document.querySelectorAll(".row-scroll");
const shelfTitle = document.getElementById("shelf-title");
const playFeaturedBtn = document.getElementById("play-featured");
const shuffleFeaturedBtn = document.getElementById("shuffle-featured");
const railHome = document.getElementById("rail-home");
const railPopular = document.getElementById("rail-popular");
const railNew = document.getElementById("rail-new");
const railFavorite = document.getElementById("rail-favorite");
const navHome = document.getElementById("nav-home");
const navList = document.getElementById("nav-list");
const adminModeBtn = document.getElementById("admin-mode-btn");
const adminPanelBtn = document.getElementById("admin-panel-btn");
const gameSearchInput = document.getElementById("game-search");
const shelfHeader = document.querySelector(".shelf-header");
const adminForm = document.getElementById("admin-form");
const adminList = document.getElementById("admin-list");
const adminCancelEdit = document.getElementById("admin-cancel-edit");
const adminSubmit = document.getElementById("admin-submit");

const adminFields = {
  id: document.getElementById("admin-game-id"),
  name: document.getElementById("admin-name"),
  tag: document.getElementById("admin-tag"),
  image: document.getElementById("admin-image"),
  detailImage: document.getElementById("admin-detail-image"),
  short: document.getElementById("admin-short"),
  detail: document.getElementById("admin-detail"),
  players: document.getElementById("admin-players"),
  playTime: document.getElementById("admin-play-time"),
  age: document.getElementById("admin-age"),
  isNew: document.getElementById("admin-is-new"),
  steps: document.getElementById("admin-steps"),
  components: document.getElementById("admin-components")
};

let games = loadGames();
let featuredIndex = 0;
let filteredGames = [...games];
let currentSearchText = "";
let searchMessageElement = null;
let isAdminMode = false;
let currentShelfMode = "all";

function openHomeView(scrollTop = false) {
  detailView.classList.add("hidden");
  adminView.classList.add("hidden");
  homeView.classList.remove("hidden");
  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function openDetailView() {
  homeView.classList.add("hidden");
  adminView.classList.add("hidden");
  detailView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openAdminView() {
  homeView.classList.add("hidden");
  detailView.classList.add("hidden");
  adminView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function saveGames() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
}

function renderHero(index) {
  if (games.length === 0) {
    heroTitle.textContent = "등록된 게임이 없습니다";
    heroDesc.textContent = "관리자 모드에서 새로운 보드게임을 추가해 주세요.";
    hero.style.backgroundImage =
      `linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.25) 100%), url("img/hero-bg.png")`;
    return;
  }
  const game = games[index];
  heroTitle.textContent = game.name;
  heroDesc.textContent = game.short;
  hero.style.backgroundImage =
    `linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.25) 100%), url("${game.detailImage}")`;
}

function renderEmptyHero(message) {
  heroTitle.textContent = message;
  heroDesc.textContent = "조건에 맞는 보드게임이 없습니다.";
  hero.style.backgroundImage =
    `linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.25) 100%), url("img/hero-bg.png")`;
}

function renderCards(items = filteredGames) {
  cardRow.innerHTML = items
    .map(
      (game) => `
      <article class="media-card" data-id="${game.id}">
        <img src="${game.image}" alt="${game.name}">
        <div class="meta">
          <div class="card-topline">
            <h3>${game.name}</h3>
            ${game.isNew ? '<span class="badge-new">신작</span>' : ""}
          </div>
          <p>${game.short}</p>
          <div class="card-actions">
            <button class="fav-btn ${game.isFavorite ? "active" : ""}" data-action="favorite" data-id="${game.id}">
              ${game.isFavorite ? "♥ 찜됨" : "♡ 찜하기"}
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function ensureSearchMessageElement() {
  if (searchMessageElement) return;
  searchMessageElement = document.createElement("p");
  searchMessageElement.className = "search-result-message";
  shelfHeader.insertAdjacentElement("afterend", searchMessageElement);
}

function updateSearchMessage() {
  ensureSearchMessageElement();
  if (!currentSearchText) {
    searchMessageElement.textContent = "";
    return;
  }

  if (filteredGames.length === 0) {
    searchMessageElement.textContent = `"${currentSearchText}" 검색 결과가 없습니다.`;
    return;
  }

  searchMessageElement.textContent = `"${currentSearchText}" 검색 결과 ${filteredGames.length}개 (${shelfTitle.textContent})`;
}

function getBaseGamesByMode() {
  if (currentShelfMode === "new") return games.filter((game) => game.isNew);
  if (currentShelfMode === "favorite") return games.filter((game) => game.isFavorite);
  return [...games];
}

function applySearch(query) {
  currentSearchText = query.trim();
  const keyword = currentSearchText.toLowerCase();
  const baseGames = getBaseGamesByMode();

  if (!keyword) {
    filteredGames = [...baseGames];
    renderCards(filteredGames);
    featuredIndex = Math.max(0, Math.min(featuredIndex, games.length - 1));
    if (filteredGames.length > 0) {
      renderHero(games.indexOf(filteredGames[0]));
    } else {
      renderEmptyHero("표시할 게임이 없습니다");
    }
    updateSearchMessage();
    return;
  }

  filteredGames = baseGames.filter((game) => {
    const fields = [game.name, game.tag, game.short, game.detail].join(" ").toLowerCase();
    return fields.includes(keyword);
  });

  renderCards(filteredGames);

  if (filteredGames.length > 0) {
    heroTitle.textContent = filteredGames[0].name;
    heroDesc.textContent = filteredGames[0].short;
    hero.style.backgroundImage =
      `linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.25) 100%), url("${filteredGames[0].detailImage}")`;
  } else {
    renderEmptyHero("검색 결과가 없습니다");
  }

  updateSearchMessage();
}

function showDetail(index) {
  if (index < 0 || index >= games.length) return;
  const game = games[index];
  const steps = game.playSteps.map((step) => `<li>${step}</li>`).join("");
  const components = game.components
    .map((item) => `<li><strong>${item.name}</strong><br>${item.desc}</li>`)
    .join("");

  detailView.innerHTML = `
    <article>
      <header class="detail-header">
        <h2>${game.name}</h2>
        <span class="detail-tag">${game.tag}</span>
        ${game.isNew ? '<span class="detail-tag">신작</span>' : ""}
      </header>
      <div class="detail-body">
        <section class="detail-main">
          <h3>개요</h3>
          <p>${game.detail}</p>
          <h3>플레이 방법</h3>
          <ol>${steps}</ol>
          <h3>소품 설명</h3>
          <ul class="component-list">${components}</ul>
        </section>
        <aside class="detail-info">
          <img src="${game.detailImage}" alt="${game.name} 대표 이미지">
          <table>
            <tr><th>장르</th><td>${game.tag}</td></tr>
            <tr><th>인원</th><td>${game.players}</td></tr>
            <tr><th>시간</th><td>${game.playTime}</td></tr>
            <tr><th>연령</th><td>${game.age}</td></tr>
          </table>
        </aside>
      </div>
      <div class="detail-footer">
        <button class="back-btn" id="back-home">홈으로 돌아가기</button>
        <button class="fav-btn ${game.isFavorite ? "active" : ""}" id="detail-fav-toggle" data-id="${game.id}">
          ${game.isFavorite ? "♥ 찜 해제" : "♡ 찜 추가"}
        </button>
      </div>
    </article>
  `;

  openDetailView();

  const backBtn = document.getElementById("back-home");
  backBtn.addEventListener("click", () => {
    openHomeView(true);
  });

  const detailFavToggle = document.getElementById("detail-fav-toggle");
  detailFavToggle.addEventListener("click", () => {
    toggleFavorite(game.id);
    const updatedIndex = games.findIndex((item) => item.id === game.id);
    showDetail(updatedIndex);
  });
}

function resetAdminForm() {
  adminFields.id.value = "";
  adminForm.reset();
  adminSubmit.textContent = "게임 추가";
}

function parseSteps(text) {
  return text.split("\n").map((line) => line.trim()).filter(Boolean);
}

function parseComponents(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split(":");
      const name = parts.shift()?.trim() || "소품";
      const desc = parts.join(":").trim() || "설명 없음";
      return { name, desc };
    });
}

function fillAdminForm(game) {
  adminFields.id.value = game.id;
  adminFields.name.value = game.name;
  adminFields.tag.value = game.tag;
  adminFields.image.value = game.image;
  adminFields.detailImage.value = game.detailImage;
  adminFields.short.value = game.short;
  adminFields.detail.value = game.detail;
  adminFields.players.value = game.players;
  adminFields.playTime.value = game.playTime;
  adminFields.age.value = game.age;
  adminFields.isNew.checked = game.isNew;
  adminFields.steps.value = game.playSteps.join("\n");
  adminFields.components.value = game.components.map((item) => `${item.name}:${item.desc}`).join("\n");
  adminSubmit.textContent = "게임 수정";
}

function renderAdminList() {
  adminList.innerHTML = games
    .map(
      (game) => `
        <article class="admin-item">
          <div>
            <h4>${game.name}</h4>
            <p>${game.tag} · ${game.players} · ${game.playTime} ${game.isNew ? "· 신작" : ""}</p>
          </div>
          <div class="admin-item-actions">
            <button class="mini-btn" data-action="edit" data-id="${game.id}">수정</button>
            <button class="mini-btn delete" data-action="delete" data-id="${game.id}">삭제</button>
          </div>
        </article>
      `
    )
    .join("");
}

function refreshAfterGameMutation() {
  filteredGames = [...getBaseGamesByMode()];
  featuredIndex = 0;
  saveGames();
  renderCards(filteredGames);
  if (filteredGames.length > 0) {
    renderHero(games.indexOf(filteredGames[0]));
  } else {
    renderEmptyHero("표시할 게임이 없습니다");
  }
  renderAdminList();
  resetAdminForm();
  gameSearchInput.value = "";
  currentSearchText = "";
  updateSearchMessage();
}

function toggleFavorite(gameId) {
  const idx = games.findIndex((game) => game.id === gameId);
  if (idx === -1) return;
  games[idx].isFavorite = !games[idx].isFavorite;
  saveGames();
  applySearch(gameSearchInput.value);
}

function setRailActive(targetMode) {
  railHome.classList.toggle("active", targetMode === "all");
  railNew.classList.toggle("active", targetMode === "new");
  railFavorite.classList.toggle("active", targetMode === "favorite");
  railPopular.classList.toggle("active", false);
}

function setShelfMode(mode) {
  currentShelfMode = mode;
  if (mode === "new") {
    shelfTitle.textContent = "신작 보드게임";
  } else if (mode === "favorite") {
    shelfTitle.textContent = "내 찜 보드게임";
  } else {
    shelfTitle.textContent = "Trending Board Games";
  }
  setRailActive(mode);
  applySearch(gameSearchInput.value);
}

function initEvents() {
  cardRow.addEventListener("click", (event) => {
    const favoriteBtn = event.target.closest("button[data-action='favorite']");
    if (favoriteBtn) {
      toggleFavorite(favoriteBtn.dataset.id);
      return;
    }

    const card = event.target.closest(".media-card");
    if (!card) return;
    const selectedGame = games.find((game) => game.id === card.dataset.id);
    if (!selectedGame) return;
    showDetail(games.indexOf(selectedGame));
  });

  rowButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = Number(btn.dataset.dir);
      cardRow.scrollBy({ left: dir * 320, behavior: "smooth" });
    });
  });

  playFeaturedBtn.addEventListener("click", () => showDetail(featuredIndex));
  shuffleFeaturedBtn.addEventListener("click", () => {
    const source = filteredGames.length > 0 ? filteredGames : games;
    const picked = source[Math.floor(Math.random() * source.length)];
    featuredIndex = games.indexOf(picked);
    renderHero(featuredIndex);
  });

  menuToggle.addEventListener("click", () => {
    sideRail.classList.toggle("open");
  });

  navHome.addEventListener("click", (event) => {
    event.preventDefault();
    openHomeView(true);
    setShelfMode("all");
  });

  navList.addEventListener("click", (event) => {
    event.preventDefault();
    openHomeView(false);
    setShelfMode("all");
    cardRow.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  gameSearchInput.addEventListener("input", (event) => {
    applySearch(event.target.value);
  });

  railHome.addEventListener("click", () => {
    openHomeView(true);
    setShelfMode("all");
  });

  railPopular.addEventListener("click", () => {
    alert("인기 탭은 나중에 구현 예정입니다.");
  });

  railNew.addEventListener("click", () => {
    openHomeView(true);
    setShelfMode("new");
  });

  railFavorite.addEventListener("click", () => {
    openHomeView(true);
    setShelfMode("favorite");
  });

  adminModeBtn.addEventListener("click", (event) => {
    event.preventDefault();
    if (!isAdminMode) {
      const code = prompt("관리자 코드를 입력하세요.");
      if (code !== ADMIN_ACCESS_CODE) {
        alert("코드가 올바르지 않습니다.");
        return;
      }
      isAdminMode = true;
      adminModeBtn.textContent = "관리자 종료";
      adminPanelBtn.classList.remove("hidden");
      alert("관리자 모드가 활성화되었습니다.");
      renderAdminList();
      openHomeView(true);
      return;
    }

    isAdminMode = false;
    adminModeBtn.textContent = "관리자 모드";
    adminPanelBtn.classList.add("hidden");
    resetAdminForm();
    openHomeView(true);
  });

  adminPanelBtn.addEventListener("click", (event) => {
    event.preventDefault();
    if (!isAdminMode) return;
    renderAdminList();
    openAdminView();
  });

  adminForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const payload = {
      id: adminFields.id.value || crypto.randomUUID(),
      name: adminFields.name.value.trim(),
      tag: adminFields.tag.value.trim(),
      image: adminFields.image.value.trim(),
      detailImage: adminFields.detailImage.value.trim(),
      short: adminFields.short.value.trim(),
      detail: adminFields.detail.value.trim(),
      players: adminFields.players.value.trim(),
      playTime: adminFields.playTime.value.trim(),
      age: adminFields.age.value.trim(),
      isNew: adminFields.isNew.checked,
      isFavorite: false,
      playSteps: parseSteps(adminFields.steps.value),
      components: parseComponents(adminFields.components.value)
    };

    const existingIndex = games.findIndex((game) => game.id === payload.id);
    if (existingIndex === -1) {
      games.unshift(payload);
    } else {
      payload.isFavorite = games[existingIndex].isFavorite;
      games[existingIndex] = payload;
    }

    refreshAfterGameMutation();
    alert(existingIndex === -1 ? "새 게임이 추가되었습니다." : "게임 정보가 수정되었습니다.");
    openAdminView();
  });

  adminCancelEdit.addEventListener("click", resetAdminForm);

  adminList.addEventListener("click", (event) => {
    const target = event.target.closest("button[data-action]");
    if (!target) return;

    const game = games.find((item) => item.id === target.dataset.id);
    if (!game) return;

    if (target.dataset.action === "edit") {
      fillAdminForm(game);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (target.dataset.action === "delete") {
      const ok = confirm(`"${game.name}" 게임을 삭제할까요?`);
      if (!ok) return;
      games = games.filter((item) => item.id !== game.id);
      refreshAfterGameMutation();
      alert("게임이 삭제되었습니다.");
      openAdminView();
    }
  });
}

function init() {
  adminModeBtn.textContent = "관리자 모드";
  adminPanelBtn.classList.add("hidden");
  setRailActive("all");
  renderHero(featuredIndex);
  renderCards(filteredGames);
  ensureSearchMessageElement();
  renderAdminList();
  initEvents();
}

init();
