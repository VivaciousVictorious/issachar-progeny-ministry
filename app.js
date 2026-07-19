const resources = {
  "Anime Bible Story: Courage Like Daniel": {
    body: "Preview flow: watch a 3-minute anime-style Bible story, read Daniel 6, discuss one brave choice, then complete a prayer challenge about discernment and courage."
  },
  "Children's Bible Study: God Loves Me": {
    body: "Preview flow: read 1 John 4:9-10, repeat the memory phrase, answer three reflection questions, and name one way to align your week with God's love."
  },
  "Worship Set: Joyful Praise for Kids": {
    body: "Preview flow: open with a call-and-response praise song, add movement prompts, pause for intercession, and close with a declaration of faith."
  }
};

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const searchInput = document.querySelector("[data-search]");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll("[data-category]")];
const documentGrid = document.querySelector("[data-document-grid]");
const emptyState = document.querySelector("[data-empty]");
const modal = document.querySelector("[data-modal]");
const toast = document.querySelector("[data-toast]");

let activeFilter = "all";

function renderDocumentResources() {
  if (!documentGrid || !Array.isArray(window.documentResources)) return;

  documentGrid.innerHTML = window.documentResources
    .map((doc) => {
      const disabled = doc.href ? "" : "aria-disabled=\"true\"";
      const href = doc.href || "#resources";
      const action = doc.href ? doc.action || "Open document" : "File pending";
      return `
        <article class="document-card reveal" data-category="${doc.category}" data-title="${doc.title}">
          <span class="tag">${doc.type}</span>
          <h3>${doc.title}</h3>
          <p>${doc.description}</p>
          <p><strong>Audience:</strong> ${doc.audience}</p>
          <a ${disabled} href="${href}">${action}</a>
        </article>
      `;
    })
    .join("");
}

const covenantStory = [
  {
    chapter: "Chapter One",
    title: "A covenant at the mountain",
    body: "At Sinai, God called Israel into covenant. The people stood at a distance while Moses went near, received the words, and carried them back.",
    contrast: "Moses stood between the holy God and a trembling nation.",
    reference: "Exodus 19:16-20; 24:3-8",
    image: "assets/covenant-01-sinai.png",
    align: "left"
  },
  {
    chapter: "Chapter Two",
    title: "Standing in the breach",
    body: "When the covenant was broken, Moses pleaded for mercy. He identified with the people and asked that judgment would not have the final word.",
    contrast: "The mediator interceded, but he could not finally remove sin.",
    reference: "Exodus 32:7-14, 30-32; Psalm 106:23",
    image: "assets/covenant-02-intercession.png",
    align: "right"
  },
  {
    chapter: "Chapter Three",
    title: "The promise of something new",
    body: "The prophets looked beyond stone tablets toward a covenant written on human hearts: God known personally, wrongdoing forgiven, and His people changed within.",
    contrast: "The old covenant revealed the need. The promise pointed forward.",
    reference: "Jeremiah 31:31-34; Ezekiel 36:26-27",
    image: "assets/covenant-03-promise.png",
    align: "top"
  },
  {
    chapter: "Chapter Four",
    title: "The covenant declared",
    body: "At the Passover table, Jesus broke bread and gave it to His disciples as the sign of His body given for them. Then He lifted the cup and declared the new covenant in His blood.",
    contrast: "The promised covenant now had a name, a meal, and a self-giving Mediator.",
    reference: "Matthew 26:26-28; Luke 22:14-20; 1 Corinthians 11:23-26",
    image: "assets/covenant-04-last-supper.png",
    align: "bottom"
  },
  {
    chapter: "Chapter Five",
    title: "The better Mediator",
    body: "What Jesus declared at the table, He fulfilled at the cross. He gave Himself and rose again. He does not merely bring a message from God: He brings us to God.",
    contrast: "One sacrifice. A better covenant. An open way.",
    reference: "Hebrews 8:6; 9:15; 10:19-22",
    image: "assets/covenant-04-jesus.png",
    align: "left"
  },
  {
    chapter: "Final Chapter",
    title: "Draw near",
    body: "Moses was a faithful servant in God's house. Jesus is the Son over the house and the one Mediator who lives to intercede. The story now asks for our response.",
    contrast: "Through Jesus, mercy becomes access, and access becomes a transformed life.",
    reference: "Hebrews 3:5-6; 7:25; 12:24; 1 Timothy 2:5",
    image: "assets/covenant-04-jesus.png",
    align: "left",
    final: true
  }
];

const reflectionCopy = {
  mercy: "You noticed mercy. Moses pleaded for mercy after covenant failure; Jesus gives Himself as the lasting answer to guilt and brings forgiveness near.",
  access: "You noticed access. Sinai emphasized distance and holiness; through Jesus, believers are invited to draw near with confidence.",
  transformation: "You noticed transformation. The promised covenant does more than regulate behavior: God writes His ways on hearts and forms a faithful people."
};

const storyCanvas = document.querySelector("[data-covenant-canvas]");
const storyContext = storyCanvas?.getContext("2d");
const storyImages = [];
let storyIndex = 0;
let reflectionChoice = "";
let personalReflection = "";
let storyTouchStart = 0;

function wrapCanvasText(context, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const testLine = line ? `${line} ${word}` : word;
    if (context.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  });

  if (line) lines.push(line);
  return lines;
}

function drawCoverImage(context, image, width, height) {
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = width / height;
  let sourceWidth = image.naturalWidth;
  let sourceHeight = image.naturalHeight;
  let sourceX = 0;
  let sourceY = 0;

  if (canvasRatio > imageRatio) {
    sourceHeight = image.naturalWidth / canvasRatio;
    sourceY = (image.naturalHeight - sourceHeight) / 2;
  } else {
    sourceWidth = image.naturalHeight * canvasRatio;
    sourceX = (image.naturalWidth - sourceWidth) / 2;
  }

  context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, width, height);
}

function drawContainImage(context, image, width, height) {
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  context.drawImage(image, (width - drawWidth) / 2, 0, drawWidth, drawHeight);
}

function renderCovenantStory() {
  if (!storyCanvas || !storyContext) return;

  const frame = storyCanvas.parentElement;
  const rect = frame.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(320, rect.width);
  const height = Math.max(280, rect.height);

  storyCanvas.width = Math.round(width * ratio);
  storyCanvas.height = Math.round(height * ratio);
  storyContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  storyContext.clearRect(0, 0, width, height);

  const scene = covenantStory[storyIndex];
  const image = storyImages[storyIndex];
  const isNarrow = width < 680;

  if (!image?.complete || !image.naturalWidth) {
    storyContext.fillStyle = "#0b0811";
    storyContext.fillRect(0, 0, width, height);
    return;
  }

  if (isNarrow && scene.align === "bottom") {
    storyContext.fillStyle = "#08050e";
    storyContext.fillRect(0, 0, width, height);
    drawContainImage(storyContext, image, width, height * 0.48);
  } else {
    drawCoverImage(storyContext, image, width, height);
  }

  const isTopPanel = !isNarrow && scene.align === "top";
  const isBottomPanel = !isNarrow && scene.align === "bottom";
  const isNarrowBottomPanel = isNarrow && scene.align === "bottom";
  const panelWidth = isNarrow
    ? width - 28
    : isBottomPanel
      ? Math.min(width - 56, 1120)
    : isTopPanel
      ? Math.min(width * 0.5, 650)
      : Math.min(width * 0.48, 610);
  const panelX = isNarrow
    ? 14
    : isBottomPanel
      ? (width - panelWidth) / 2
    : isTopPanel
      ? (width - panelWidth) / 2
      : scene.align === "right"
        ? width - panelWidth - 28
        : 28;
  const panelY = isNarrow
    ? isNarrowBottomPanel
      ? height * 0.39
      : height * 0.28
    : isBottomPanel
      ? height * 0.61
      : isTopPanel
        ? 24
        : 34;
  const panelHeight = isNarrow
    ? height - panelY - 18
    : isBottomPanel
      ? height - panelY - 20
    : isTopPanel
      ? Math.min(height * 0.58, 470)
      : height - 68;

  const shade = isBottomPanel
    ? storyContext.createLinearGradient(0, height, 0, height * 0.45)
    : storyContext.createLinearGradient(
        scene.align === "right" ? width : 0,
        0,
        scene.align === "right" ? width * 0.42 : width * 0.58,
        0
      );
  shade.addColorStop(0, "rgba(8, 5, 14, 0.92)");
  shade.addColorStop(1, "rgba(8, 5, 14, 0.05)");
  storyContext.fillStyle = shade;
  storyContext.fillRect(0, 0, width, height);

  storyContext.fillStyle = "rgba(8, 5, 14, 0.84)";
  storyContext.fillRect(panelX, panelY, panelWidth, panelHeight);
  storyContext.strokeStyle = "rgba(242, 184, 75, 0.7)";
  storyContext.lineWidth = 2;
  storyContext.strokeRect(panelX, panelY, panelWidth, panelHeight);

  const padding = isNarrow ? 18 : 28;
  const textX = panelX + padding;
  const textWidth = panelWidth - padding * 2;
  let textY = panelY + padding;

  storyContext.fillStyle = "#f2b84b";
  storyContext.font = `900 ${isNarrow ? 12 : 15}px Nunito, sans-serif`;
  storyContext.fillText(scene.chapter.toUpperCase(), textX, textY);
  textY += isNarrow ? 30 : 42;

  storyContext.fillStyle = "#ffffff";
  storyContext.font = `900 ${isNarrow ? 25 : 43}px Nunito, sans-serif`;
  const titleLines = wrapCanvasText(storyContext, scene.title, textWidth);
  titleLines.forEach((line) => {
    storyContext.fillText(line, textX, textY);
    textY += isNarrow ? 28 : 46;
  });
  textY += isNarrow ? 10 : 18;

  storyContext.fillStyle = "rgba(255, 255, 255, 0.84)";
  storyContext.font = `600 ${isNarrow ? 13 : 18}px "Plus Jakarta Sans", sans-serif`;
  const bodyLineHeight = isNarrow ? 19 : 28;
  const bodyLines = wrapCanvasText(storyContext, scene.body, textWidth);
  bodyLines.forEach((line) => {
    storyContext.fillText(line, textX, textY);
    textY += bodyLineHeight;
  });

  let closingThought = scene.contrast;
  if (scene.final && reflectionChoice) closingThought = reflectionCopy[reflectionChoice];
  if (scene.final && personalReflection) closingThought = `Your thought: ${personalReflection}`;

  const closingLines = wrapCanvasText(storyContext, closingThought, textWidth);
  const closingHeight = closingLines.length * bodyLineHeight + 24;
  let closingY = panelY + panelHeight - closingHeight;
  closingY = Math.max(closingY, textY + 12);

  storyContext.fillStyle = "#f2b84b";
  storyContext.fillRect(textX, closingY - 14, 44, 3);
  storyContext.font = `800 ${isNarrow ? 13 : 17}px Nunito, sans-serif`;
  closingLines.forEach((line) => {
    storyContext.fillText(line, textX, closingY);
    closingY += bodyLineHeight;
  });

  document.querySelector("[data-story-position]").textContent =
    `${String(storyIndex + 1).padStart(2, "0")} / ${String(covenantStory.length).padStart(2, "0")}`;
  document.querySelector("[data-story-reference]").textContent = scene.reference;
  document.querySelector("[data-story-progress]").style.width =
    `${((storyIndex + 1) / covenantStory.length) * 100}%`;
  document.querySelector("[data-canvas-loading]").hidden = true;
}

function goToStoryChapter(index) {
  storyIndex = (index + covenantStory.length) % covenantStory.length;
  renderCovenantStory();
}

if (storyCanvas) {
  covenantStory.forEach((scene, index) => {
    const image = new Image();
    image.src = scene.image;
    image.addEventListener("load", () => {
      if (index === storyIndex) renderCovenantStory();
    });
    storyImages.push(image);
  });

  document.querySelector("[data-story-prev]").addEventListener("click", () => goToStoryChapter(storyIndex - 1));
  document.querySelector("[data-story-next]").addEventListener("click", () => goToStoryChapter(storyIndex + 1));

  storyCanvas.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      goToStoryChapter(storyIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
  });

  storyCanvas.addEventListener("touchstart", (event) => {
    storyTouchStart = event.changedTouches[0].clientX;
  }, { passive: true });

  storyCanvas.addEventListener("touchend", (event) => {
    const distance = event.changedTouches[0].clientX - storyTouchStart;
    if (Math.abs(distance) > 48) goToStoryChapter(storyIndex + (distance < 0 ? 1 : -1));
  }, { passive: true });

  document.querySelectorAll("[data-reflection]").forEach((button) => {
    button.addEventListener("click", () => {
      reflectionChoice = button.dataset.reflection;
      document.querySelectorAll("[data-reflection]").forEach((item) => {
        item.classList.toggle("active", item === button);
      });
      document.querySelector("[data-reflection-response]").textContent = reflectionCopy[reflectionChoice];
      if (storyIndex === covenantStory.length - 1) renderCovenantStory();
    });
  });

  document.querySelector("[data-reflection-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    personalReflection = document.querySelector("[data-story-thought]").value.trim();
    if (!personalReflection) {
      showToast("Write a short reflection first.");
      return;
    }
    document.querySelector("[data-reflection-response]").textContent =
      `Your thought is now part of the final chapter: “${personalReflection}”`;
    goToStoryChapter(covenantStory.length - 1);
  });

  window.addEventListener("resize", renderCovenantStory);
}

function setHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function filterResources() {
  const query = searchInput.value.trim().toLowerCase();
  const allCards = [...document.querySelectorAll("[data-category]")];
  let visibleCount = 0;

  allCards.forEach((card) => {
    const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
    const haystack = `${card.dataset.title} ${card.textContent}`.toLowerCase();
    const matchesQuery = haystack.includes(query);
    const shouldShow = matchesFilter && matchesQuery;
    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });

  emptyState.hidden = visibleCount !== 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function readSubmissions() {
  return JSON.parse(localStorage.getItem("ipm-submissions") || "[]");
}

function writeSubmission(type, data) {
  const submissions = readSubmissions();
  submissions.unshift({
    type,
    data,
    createdAt: new Date().toLocaleString()
  });
  localStorage.setItem("ipm-submissions", JSON.stringify(submissions));
  renderDashboard();
}

function renderDashboard() {
  const submissions = readSubmissions();
  const registrationCount = submissions.filter((item) => item.type === "registration").length;
  const inviteCount = submissions.filter((item) => item.type === "invite").length;
  const list = document.querySelector("[data-submissions]");

  document.querySelector("[data-registration-count]").textContent = registrationCount;
  document.querySelector("[data-invite-count]").textContent = inviteCount;

  if (!submissions.length) {
    list.innerHTML = "<article><h4>No submissions yet</h4><p>Registrations and teaching invites will appear here during this preview.</p></article>";
    return;
  }

  list.innerHTML = submissions
    .map((submission) => {
      const details = Object.entries(submission.data)
        .map(([key, value]) => `${key}: ${value}`)
        .join(" | ");
      return `<article><h4>${submission.type}</h4><p>${details}</p><small>${submission.createdAt}</small></article>`;
    })
    .join("");
}

function openAdmin() {
  const code = document.querySelector("[data-admin-code]").value.trim();
  if (code !== "IPM2026") {
    showToast("Use the preview passcode: IPM2026");
    return;
  }
  document.querySelector("[data-admin-login]").hidden = true;
  document.querySelector("[data-admin-panel]").hidden = false;
  renderDashboard();
}

navToggle.addEventListener("click", () => {
  nav.classList.toggle("is-open");
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) nav.classList.remove("is-open");
});

window.addEventListener("scroll", setHeaderState);
setHeaderState();

searchInput.addEventListener("input", filterResources);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    filterResources();
  });
});

document.querySelectorAll("[data-open-resource]").forEach((button) => {
  button.addEventListener("click", () => {
    const title = button.dataset.openResource;
    document.querySelector("[data-modal-title]").textContent = title;
    document.querySelector("[data-modal-body]").textContent = resources[title].body;
    modal.showModal();
  });
});

document.querySelector("[data-close-modal]").addEventListener("click", () => modal.close());

document.querySelectorAll("[data-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    writeSubmission(form.dataset.form, data);
    form.reset();
    showToast("Saved to the preview dashboard. Real email/CMS delivery can be connected next.");
  });
});

document.querySelector("[data-admin-enter]").addEventListener("click", openAdmin);
document.querySelector("[data-admin-lock]").addEventListener("click", () => {
  document.querySelector("[data-admin-login]").hidden = false;
  document.querySelector("[data-admin-panel]").hidden = true;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.16 }
);

renderDocumentResources();
document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
renderDashboard();
