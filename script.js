const chapters = [
  {
    id: "foshan",
    title: "FOSHAN",
    label: "佛山",
    short: "城市日光",
    tone: "city",
    summary: "城市边缘的日光、白墙和行走的片刻，被整理成一份私人旅行档案。",
    route: "岭南天地 / 深藏咖啡店 / samkk",
    photos: [
      "assets/web-photos/foshan-lingnan.jpg",
      "assets/web-photos/foshan-shencang-cafe-1.jpg",
      "assets/web-photos/foshan-shencang-cafe-2.jpg",
      "assets/web-photos/foshan-shencang-cafe-3.jpg",
      "assets/web-photos/foshan-samkk.jpg",
    ],
  },
  {
    id: "yangshuo",
    title: "YANGSHUO",
    label: "广西",
    short: "山水窗边",
    tone: "warm",
    summary: "木窗、红花、山影和慢下来的空气，像一段被阳光收藏的南方假日。",
    route: "Yangshuo / karst light / warm window",
    photos: [
      "assets/web-photos/guangxi-yangshuo-1.jpg",
      "assets/web-photos/guangxi-yangshuo-2.jpg",
      "assets/web-photos/guangxi-yangshuo-3.jpg",
      "assets/web-photos/guangxi-yangshuo-4.jpg",
      "assets/web-photos/guangxi-yangshuo-5.jpg",
    ],
  },
  {
    id: "dangling",
    title: "DANGLING",
    label: "川西",
    short: "雪线湖光",
    tone: "mountain",
    summary: "雪线、湖水和金色树林把画面拉得很远，像一场冷空气里的长镜头。",
    route: "West Sichuan / snow ridge / gold trees",
    photos: [
      "assets/web-photos/chuanxi-dangling-1.jpg",
      "assets/web-photos/chuanxi-dangling-2.jpg",
      "assets/web-photos/chuanxi-dangling-3.jpg",
      "assets/web-photos/chuanxi-dangling-4.jpg",
    ],
  },
  {
    id: "shaoguan",
    title: "SHAOGUAN",
    label: "韶关",
    short: "林间旧色",
    tone: "warm",
    summary: "山路、林间和旧时光的颜色，构成一组更安静也更有颗粒感的旅途。",
    route: "Shaoguan / forest road / quiet frame",
    photos: [
      "assets/web-photos/shaoguan-donghuasi-1.jpg",
      "assets/web-photos/shaoguan-donghuasi-2.jpg",
      "assets/web-photos/shaoguan-huxinba.jpg",
      "assets/web-photos/shaoguan-nanhuasi.jpg",
      "assets/web-photos/shaoguan-huanghua-1.jpg",
      "assets/web-photos/shaoguan-huanghua-2.jpg",
    ],
  },
  {
    id: "lixiaolu",
    title: "LI XIAO LU",
    label: "川西理小路",
    short: "高原公路",
    tone: "mountain",
    summary: "路在高原上展开，天空和山体成为这个章节里最锋利的视觉线索。",
    route: "Lixiaolu / plateau road / cold air",
    photos: [
      "assets/web-photos/chuanxi-lixiaolu-1.jpg",
      "assets/web-photos/chuanxi-lixiaolu-2.jpg",
      "assets/web-photos/chuanxi-lixiaolu-3.jpg",
    ],
  },
  {
    id: "shenzhen",
    title: "SHENZHEN",
    label: "深圳",
    short: "蓝白城市",
    tone: "city",
    summary: "蓝天、白色建筑和海风感的城市片段，干净得像一个新的开始。",
    route: "Shenzhen / blue-white / city pause",
    photos: [
      "assets/web-photos/shenzhen-dameisha-1.jpg",
      "assets/web-photos/shenzhen-dameisha-2.jpg",
      "assets/web-photos/shenzhen-university-1.jpg",
      "assets/web-photos/shenzhen-university-2.jpg",
      "assets/web-photos/shenzhen-university-3.jpg",
    ],
  },
  {
    id: "zhuhai",
    title: "ZHUHAI",
    label: "珠海",
    short: "海边松弛",
    tone: "coast",
    summary: "海面、空气和轻盈的蓝色，让最后一组照片带着一点靠岸的松弛。",
    route: "Zhuhai / sea light / soft landing",
    photos: [
      "assets/web-photos/zhuhai-uic.jpg",
      "assets/web-photos/zhuhai-sunmoon-1.jpg",
      "assets/web-photos/zhuhai-sunmoon-2.jpg",
    ],
  },
];

const paletteIds = ["foshan", "yangshuo", "dangling", "shaoguan", "lixiaolu", "shenzhen", "zhuhai"];
const params = new URLSearchParams(window.location.search);
const requestedPalette = params.get("palette");
const requestedChapterParam = params.get("chapter");
const requestedChapter = requestedChapterParam === null ? NaN : Number(requestedChapterParam);

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

const captionMap = {
  "foshan-lingnan": "岭南天地",
  "foshan-shencang-cafe-1": "深藏咖啡店",
  "foshan-shencang-cafe-2": "深藏咖啡店",
  "foshan-shencang-cafe-3": "深藏咖啡店",
  "foshan-samkk": "samkk",
  "guangxi-yangshuo-1": "阳朔",
  "guangxi-yangshuo-2": "阳朔",
  "guangxi-yangshuo-3": "阳朔",
  "guangxi-yangshuo-4": "阳朔",
  "guangxi-yangshuo-5": "阳朔",
  "chuanxi-dangling-1": "党岭",
  "chuanxi-dangling-2": "党岭",
  "chuanxi-dangling-3": "党岭",
  "chuanxi-dangling-4": "党岭",
  "shaoguan-donghuasi-1": "东华寺",
  "shaoguan-donghuasi-2": "东华寺",
  "shaoguan-huxinba": "湖心坝",
  "shaoguan-nanhuasi": "韶关南华寺",
  "shaoguan-huanghua-1": "黄花风铃木",
  "shaoguan-huanghua-2": "黄花风铃木",
  "chuanxi-lixiaolu-1": "理小路",
  "chuanxi-lixiaolu-2": "理小路",
  "chuanxi-lixiaolu-3": "理小路",
  "shenzhen-dameisha-1": "大梅沙",
  "shenzhen-dameisha-2": "大梅沙",
  "shenzhen-university-1": "深圳大学",
  "shenzhen-university-2": "深圳大学",
  "shenzhen-university-3": "深圳大学",
  "zhuhai-uic": "UIC",
  "zhuhai-sunmoon-1": "日月贝",
  "zhuhai-sunmoon-2": "日月贝",
};

const photos = chapters.flatMap((chapter, chapterIndex) =>
  chapter.photos.map((src, photoIndex) => ({
    src,
    chapter,
    chapterIndex,
    photoIndex,
    caption: makeCaption(src, chapter),
  }))
);

const rail = document.querySelector("#galleryRail");
const filmDock = document.querySelector("#filmDock");
const chapterNav = document.querySelector("#chapterNav");
const progressBar = document.querySelector("#progressBar");
const galleryKicker = document.querySelector("#galleryKicker");
const chapterLabel = document.querySelector("#chapterLabel");
const placeTitle = document.querySelector("#placeTitle");
const placeSummary = document.querySelector("#placeSummary");
const photoCount = document.querySelector("#photoCount");
const toneLabel = document.querySelector("#toneLabel");
const activeIndex = document.querySelector("#activeIndex");
const selectedCaption = document.querySelector("#selectedCaption");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCaption = document.querySelector("#lightboxCaption");

let activePhoto = 0;
let activeChapterIndex = -1;
let isCover = true;
let raf = 0;
let activeViewKey = "";
let panelTimer = 0;
let stageTimer = 0;
let routeTimer = 0;
let isReturningToCover = false;

function applyPlacePalette(id = "") {
  paletteIds.forEach((paletteId) => document.body.classList.remove(`palette-${paletteId}`));
  if (paletteIds.includes(id)) {
    document.body.classList.add(`palette-${id}`);
  }
}

function pad(number) {
  return String(number).padStart(2, "0");
}

function makeCaption(src, chapter) {
  const raw = decodeURIComponent(src.split("/").pop()).replace(/\.[^.]+$/, "");
  if (captionMap[raw]) return `${chapter.label} · ${captionMap[raw]}`;

  const cleaned = raw
    .replace(/\d+$/g, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return `${chapter.label} · ${chapter.short}`;
  return `${chapter.label} · ${cleaned}`;
}

function firstPhotoIndex(chapterIndex) {
  return photos.findIndex((photo) => photo.chapterIndex === chapterIndex);
}

function markActiveCards(index) {
  document.querySelector(".cover-card")?.classList.toggle("active", index === -1);
  document.querySelector(".photo-stage")?.classList.toggle("active", index !== -1);
  document.querySelectorAll(".film-thumb").forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === index);
  });
}

function transitionPanel(nextKey, update) {
  if (activeViewKey === nextKey) {
    update();
    return;
  }

  activeViewKey = nextKey;
  clearTimeout(panelTimer);
  document.body.dataset.swapDirection = nextKey === "cover" ? "back" : "forward";
  document.body.classList.add("is-swapping");

  panelTimer = window.setTimeout(() => {
    update();
    requestAnimationFrame(() => {
      document.body.classList.remove("is-swapping");
      document.body.classList.add("has-swapped");
      window.setTimeout(() => document.body.classList.remove("has-swapped"), 420);
    });
  }, 120);
}

function renderChapters() {
  chapterNav.innerHTML = chapters
    .map(
      (chapter, index) => `
        <button class="chapter-button" data-chapter="${index}">
          <small>${pad(index + 1)}</small>
          <strong>${chapter.label}</strong>
          <small>${chapter.short}</small>
        </button>
      `
    )
    .join("");

  chapterNav.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-chapter]");
    if (!button) return;
    scrollToPhoto(firstPhotoIndex(Number(button.dataset.chapter)));
  });
}

function coverMarkup() {
  return `
    <article class="cover-card active" data-cover="true">
      <div class="cover-meta">
        <span>TRAVEL JOURNAL</span>
        <span>ROLL 01 · COVER</span>
      </div>
      <div class="cover-orbit" aria-hidden="true"></div>
      <div class="place-stack">
        ${chapters
          .map(
            (chapter, index) => `
              <button class="place-strip" data-chapter="${index}" style="--i:${index}">
                <img src="${chapter.photos[0]}" alt="" />
                <span>${pad(index + 1)}</span>
                <div>
                  <strong>${chapter.label}</strong>
                  <em>${chapter.route}</em>
                </div>
                <small>${pad(chapter.photos.length)}P</small>
              </button>
            `
          )
          .join("")}
      </div>
      <div class="cover-footer">
        <span>SCROLL TO ENTER</span>
        <b>PHOTO ARCHIVE</b>
      </div>
    </article>
  `;
}

function stageMarkup() {
  const photo = photos[0];
  return `
    <article class="photo-stage" data-stage="true">
      <div class="stage-glow" style="background-image:url('${photo.src}')"></div>
      <div class="stage-frame">
        <div class="stage-photo-window">
          <img class="stage-image" id="stageImage" src="${photo.src}" alt="${photo.chapter.label} 旅行照片" />
        </div>
        <div class="stage-info">
          <div class="stage-meta">
            <span id="stageKicker">${photo.chapter.label} / ${pad(photo.photoIndex + 1)} OF ${pad(photo.chapter.photos.length)}</span>
            <strong id="stageCaption">${photo.caption}</strong>
          </div>
          <div class="stage-count" id="stageCount">${pad(photo.photoIndex + 1)}</div>
        </div>
      </div>
    </article>
  `;
}

function filmDockMarkup() {
  return photos
    .map(
      (item, index) => `
        <button class="film-thumb" data-index="${index}" aria-label="${item.caption}">
          <img src="${item.src}" alt="" loading="${index < 8 ? "eager" : "lazy"}" />
        </button>
      `
    )
    .join("");
}

function renderPhotos() {
  rail.innerHTML = coverMarkup() + stageMarkup();
  filmDock.innerHTML = filmDockMarkup();

  rail.addEventListener("click", (event) => {
    const strip = event.target.closest(".place-strip");
    if (strip) {
      scrollToPhoto(firstPhotoIndex(Number(strip.dataset.chapter)), { syncThumb: true });
      return;
    }

    const stage = event.target.closest(".stage-frame");
    if (!stage) return;
    const photo = photos[activePhoto];
    lightboxImage.src = photo.src;
    lightboxImage.alt = `${photo.chapter.label} 旅行照片`;
    lightboxCaption.textContent = photo.caption;
    lightbox.showModal();
  });

  filmDock.addEventListener("click", (event) => {
    const thumb = event.target.closest(".film-thumb");
    if (!thumb) return;
    scrollToPhoto(Number(thumb.dataset.index), { behavior: "auto", syncThumb: false });
  });

  filmDock.addEventListener("mouseover", (event) => {
    const thumb = event.target.closest(".film-thumb");
    if (!thumb) return;
    scrollToPhoto(Number(thumb.dataset.index), { behavior: "auto", syncThumb: false });
  });

  document.querySelectorAll(".film-thumb").forEach((thumb) => {
    thumb.addEventListener("pointerenter", () => {
      scrollToPhoto(Number(thumb.dataset.index), { behavior: "auto", syncThumb: false });
    });
  });
}

function setCover() {
  isCover = true;
  activeChapterIndex = -1;
  markActiveCards(-1);
  document.querySelectorAll(".chapter-button").forEach((button) => button.classList.remove("active"));

  transitionPanel("cover", () => {
    document.body.dataset.mode = "cover";
    document.body.dataset.tone = "city";
    applyPlacePalette(requestedPalette);
    chapterLabel.textContent = "TRAVEL INDEX";
    placeTitle.textContent = "CHINA";
    placeTitle.classList.remove("is-long-title");
    placeSummary.textContent = "从城市蓝天到川西雪线，从阳朔窗边到海边日光，把这些旅行切片整理成一条可以滑动的视觉路线。";
    photoCount.textContent = pad(photos.length);
    toneLabel.textContent = "ARCHIVE";
    activeIndex.textContent = pad(chapters.length);
    galleryKicker.textContent = "CHINA 2026 · TRAVEL JOURNAL";
    selectedCaption.textContent = "ROLL INDEX / CLICK A SPOT";
    progressBar.style.width = "0%";
  });
}

function setActive(index, options = {}) {
  isCover = false;
  const previousPhoto = activePhoto;
  activePhoto = Math.max(0, Math.min(index, photos.length - 1));
  const photo = photos[activePhoto];
  const chapter = photo.chapter;
  const previousChapter = activeChapterIndex;
  const isRouteShift = previousChapter !== -1 && previousChapter !== photo.chapterIndex;
  activeChapterIndex = photo.chapterIndex;

  markActiveCards(activePhoto);
  const direction = options.direction || (activePhoto >= previousPhoto ? "next" : "prev");
  updateStagePhoto(photo, isRouteShift ? "route" : "photo", {
    syncThumb: Boolean(options.syncThumb),
    direction,
  });

  document.querySelectorAll(".chapter-button").forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === photo.chapterIndex);
  });

  transitionPanel(`photo-${photo.chapterIndex}`, () => {
    document.body.dataset.mode = "photo";
    document.body.dataset.tone = chapter.tone;
    applyPlacePalette(chapter.id);
    chapterLabel.textContent = chapter.label;
    placeTitle.textContent = chapter.title;
    placeTitle.classList.toggle("is-long-title", chapter.title.length >= 8);
    placeSummary.textContent = chapter.summary;
    photoCount.textContent = pad(chapter.photos.length);
    toneLabel.textContent = chapter.short;
    activeIndex.textContent = pad(photo.photoIndex + 1);
    galleryKicker.textContent = "NOW VIEWING";
    selectedCaption.textContent = photo.caption;
    progressBar.style.width = `${((activePhoto + 1) / photos.length) * 100}%`;
  });
}

function updateStagePhoto(photo, motion = "photo", options = {}) {
  const stage = document.querySelector(".photo-stage");
  const image = document.querySelector("#stageImage");
  const glow = document.querySelector(".stage-glow");
  const kicker = document.querySelector("#stageKicker");
  const caption = document.querySelector("#stageCaption");
  const count = document.querySelector("#stageCount");
  const activeThumb = document.querySelector(`.film-thumb[data-index="${activePhoto}"]`);

  if (!stage || !image || !glow) return;

  clearTimeout(stageTimer);
  clearTimeout(routeTimer);
  stage.dataset.motion = motion;
  stage.dataset.direction = options.direction || "next";
  stage.classList.remove("is-photo-changing", "is-route-changing");
  filmDock.classList.remove("is-reloading");
  void stage.offsetWidth;
  stage.classList.add(motion === "route" ? "is-route-changing" : "is-photo-changing");
  if (motion === "route") {
    document.body.classList.add("is-route-shifting");
    filmDock.classList.add("is-reloading");
  }

  window.setTimeout(() => {
    image.src = photo.src;
    image.alt = `${photo.chapter.label} 旅行照片`;
    glow.style.backgroundImage = `url('${photo.src}')`;
    kicker.textContent = `${photo.chapter.label} / ${pad(photo.photoIndex + 1)} OF ${pad(photo.chapter.photos.length)}`;
    caption.textContent = photo.caption;
    count.textContent = pad(photo.photoIndex + 1);
    if (options.syncThumb) {
      activeThumb?.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
    }
  }, 90);

  stageTimer = window.setTimeout(() => {
    stage.classList.remove("is-photo-changing", "is-route-changing");
    filmDock.classList.remove("is-reloading");
  }, motion === "route" ? 760 : 520);

  routeTimer = window.setTimeout(() => {
    document.body.classList.remove("is-route-shifting");
  }, 880);
}

function getClosestIndex() {
  const railCenter = rail.scrollLeft + rail.clientWidth / 2;
  const cover = document.querySelector(".cover-card");

  if (cover) {
    const coverCenter = cover.offsetLeft + cover.offsetWidth / 2;
    if (Math.abs(coverCenter - railCenter) < cover.offsetWidth * 0.45) {
      return -1;
    }
  }

  let closest = 0;
  let closestDistance = Infinity;
  const stage = document.querySelector(".photo-stage");
  if (!stage) return closest;
  return Math.abs(stage.offsetLeft + stage.offsetWidth / 2 - railCenter) < stage.offsetWidth * 0.5 ? activePhoto : -1;
}

function scrollToPhoto(index, options = {}) {
  const nextPhoto = Math.max(0, Math.min(index, photos.length - 1));
  const direction = options.direction || (nextPhoto >= activePhoto ? "next" : "prev");
  document.querySelector(".photo-stage")?.scrollIntoView({ behavior: options.behavior || "smooth", inline: "center", block: "nearest" });
  setActive(nextPhoto, { ...options, direction });
}

function scrollToCover() {
  isReturningToCover = true;
  setCover();
  window.setTimeout(() => {
    rail.scrollTo({ left: 0, behavior: "smooth" });
    document.querySelector(".cover-card")?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, 160);
  window.setTimeout(() => {
    isReturningToCover = false;
  }, 900);
}

function resetToCover() {
  rail.scrollLeft = 0;
  document.querySelector(".cover-card")?.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
}

rail.addEventListener("scroll", () => {
  if (isReturningToCover) return;
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const closest = getClosestIndex();
    if (closest === -1) {
      if (!isCover) setCover();
    } else if (isCover || closest !== activePhoto) {
      setActive(closest);
    }
  });
});

rail.addEventListener(
  "wheel",
  (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    rail.scrollBy({ left: event.deltaY, behavior: "smooth" });
  },
  { passive: false }
);

document.querySelector("#prevBtn").addEventListener("click", () => {
  if (isCover) return;
  if (activePhoto === 0) {
    scrollToCover();
  } else {
    scrollToPhoto(activePhoto - 1, { syncThumb: true });
  }
});

document.querySelector("#nextBtn").addEventListener("click", () => scrollToPhoto(isCover ? 0 : activePhoto + 1, { syncThumb: true }));
document.querySelector("#homeBtn").addEventListener("click", () => scrollToCover());
document.querySelector("#closeLightbox").addEventListener("click", () => lightbox.close());

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !isCover) scrollToCover();
  if (event.key === "ArrowRight") scrollToPhoto(isCover ? 0 : activePhoto + 1, { syncThumb: true });
  if (event.key === "ArrowLeft") {
    if (isCover) return;
    if (activePhoto === 0) {
      scrollToCover();
    } else {
      scrollToPhoto(activePhoto - 1, { syncThumb: true });
    }
  }
});

document.addEventListener("pointermove", (event) => {
  const x = (event.clientX / window.innerWidth - 0.5).toFixed(3);
  const y = (event.clientY / window.innerHeight - 0.5).toFixed(3);
  document.documentElement.style.setProperty("--mx", x);
  document.documentElement.style.setProperty("--my", y);
});

renderChapters();
renderPhotos();
resetToCover();
setCover();

requestAnimationFrame(() => {
  document.body.classList.add("is-loaded");
});

if (Number.isInteger(requestedChapter) && requestedChapter >= 0 && requestedChapter < chapters.length) {
  window.setTimeout(() => {
    scrollToPhoto(firstPhotoIndex(requestedChapter), { behavior: "auto", syncThumb: true });
  }, 160);
}

const theme = params.get("theme");
if (["warm", "green", "gold"].includes(theme)) {
  document.body.classList.add(`theme-${theme}`);
}
