
const feed = document.querySelector("#journal-feed");

function makeMedia(media) {
  if (!media) return "";

  if (media.type === "image") {
    return `
      <div class="entry-media">
        <img src="${media.src}" alt="Journal image" loading="lazy">
      </div>
    `;
  }

  if (media.type === "video") {
    return `
      <div class="entry-media">
        <video controls preload="metadata" src="${media.src}">
          Your browser does not support video playback.
        </video>
      </div>
    `;
  }

  if (media.type === "embed") {
    return `
      <div class="entry-media">
        <iframe
          src="${media.src}"
          title="Embedded video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
          loading="lazy">
        </iframe>
      </div>
    `;
  }

  return "";
}


function makeCarousel(items, postIndex) {
  const carouselId = `carousel-${postIndex}`;

  const slides = items.map((item, index) => `
    <div class="carousel-slide ${index === 0 ? "active" : ""}"
         data-slide="${index}"
         style="aspect-ratio: ${item.aspectRatio || "1 / 1"}">
      ${makeMedia(item)}
    </div>
  `).join("");

 const captions = items.map((item, index) => {
    if (!item.caption) return "";

    return `
      <div class="carousel-caption ${index === 0 ? "active" : ""}"
           data-caption="${index}">
        ${item.caption}
      </div>
    `;
  }).join("");

  const dots = items.map((item, index) => `
    <button
      class="carousel-dot ${index === 0 ? "active" : ""}"
      data-go-to="${index}"
      aria-label="Go to slide ${index + 1}">
    </button>
  `).join("");

  return `
    <div class="carousel" id="${carouselId}">
      <div class="carousel-window">
        ${slides}
      </div>

      ${captions}

      <div class="carousel-controls">
        <button class="carousel-arrow" data-direction="-1" aria-label="Previous slide">‹</button>
        <div class="carousel-dots">${dots}</div>
        <button class="carousel-arrow" data-direction="1" aria-label="Next slide">›</button>
      </div>
    </div>
  `;
}

function makeDescription(post) {
  return `
    ${post.intro ? `<p class="entry-intro"><strong>${post.intro}</strong></p>` : ""}
    ${post.credit ? `<p class="entry-credit"><em>${post.credit}</em></p>` : ""}
    ${post.details ? `
      <ul class="entry-details">
        ${post.details.map(item => `<li>${item}</li>`).join("")}
      </ul>
    ` : ""}
    ${post.text ? `<p class="entry-description">${post.text}</p>` : ""}
  `;
}


function renderPosts() {
  feed.innerHTML = [...posts].reverse().map((post, index) => `
    <article class="entry" id="${post.id}">
      <div class="entry-date">${post.date || ""}</div>

      ${post.title ? `<h3 class="entry-title">${post.title}</h3>` : ""}

      ${post.song ? `<div class="entry-song">♫ ${post.song}</div>` : ""}

      ${post.mediaItems
        ? makeCarousel(post.mediaItems, index)
        : makeMedia(post.media)}

      ${makeDescription(post)}

 <button
  class="post-link"
  type="button"
  data-post-link="${post.id}"
  title="Copy link to post"
  aria-label="Copy link to post"
>
  <span class="post-link-text">Copy Link</span>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
  </svg>
</button>

      ${makeComments(post)}
    </article>
  `).join("");

  setupCarousels();
  setupPostLinks();
  renderSidebar();
}


function renderSidebar() {
  const sidebar = document.querySelector(".sidebar-links");

  if (!sidebar) return;

  const orderedPosts = [...posts].reverse();
  const years = new Map();

  orderedPosts.forEach(post => {
    const year = (post.date || "").match(/\d{4}/)?.[0] || "Other";

    if (!years.has(year)) {
      years.set(year, []);
    }

    years.get(year).push(post);
  });

  const latestYear = [...years.keys()].find(year => year !== "Other");

  sidebar.innerHTML = [...years.entries()].map(([year, yearPosts]) => `
    <details class="sidebar-year" ${year === latestYear ? "open" : ""}>
      <summary>
        <span>${year}</span>
        <span class="sidebar-year-toggle"></span>
      </summary>

      <div class="sidebar-year-posts">
        ${yearPosts.map(post => `
          <a href="#${post.id}" class="sidebar-link">
            <span class="sidebar-date">${post.date || ""}</span>
            <span class="sidebar-post-title">${post.title || "Untitled"}</span>
          </a>
        `).join("")}
      </div>
    </details>
  `).join("");
}

function makeComments(post) {
  const postId = [post.date, post.title]
    .filter(Boolean)
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `
    <div class="comments-section">
      <button class="comments-toggle" type="button" aria-expanded="false">
        ♡ comments ♡ <span>＋</span>
      </button>

      <div class="comments-content" hidden>
        <div
          class="fastcomments-widget"
          data-url-id="lilis-corner-${postId}">
        </div>
      </div>
    </div>
  `;
}


function setupCarousels() {
  document.querySelectorAll(".carousel").forEach(carousel => {
    const slides = carousel.querySelectorAll(".carousel-slide");
    const dots = carousel.querySelectorAll(".carousel-dot");
    const captions = carousel.querySelectorAll(".carousel-caption");
    const windowArea = carousel.querySelector(".carousel-window");
    let current = 0;

    function showSlide(index) {
      current = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === current);
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === current);
      });
      captions.forEach(caption => {
  caption.classList.toggle(
    "active",
    Number(caption.dataset.caption) === current
  );
});
    }

    carousel.querySelectorAll(".carousel-arrow").forEach(button => {
      button.addEventListener("click", () => {
        showSlide(current + Number(button.dataset.direction));
      });
    });

    dots.forEach(dot => {
      dot.addEventListener("click", () => {
        showSlide(Number(dot.dataset.goTo));
      });
    });

    let touchStartX = 0;

    windowArea.addEventListener("touchstart", event => {
      touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    windowArea.addEventListener("touchend", event => {
      const touchEndX = event.changedTouches[0].screenX;
      const distance = touchEndX - touchStartX;

      if (Math.abs(distance) > 50) {
        showSlide(current + (distance < 0 ? 1 : -1));
      }
    }, { passive: true });
  });
}


function setupFastComments() {
  document.querySelectorAll(".comments-section").forEach(section => {
    const toggle = section.querySelector(".comments-toggle");
    const content = section.querySelector(".comments-content");
    const widget = section.querySelector(".fastcomments-widget");
    const symbol = toggle.querySelector("span");

    toggle.addEventListener("click", () => {
      const isOpening = content.hidden;

      content.hidden = !isOpening;
      toggle.setAttribute("aria-expanded", isOpening);
      symbol.textContent = isOpening ? "－" : "＋";

      // Only load FastComments the first time it's opened
      if (isOpening && !widget.dataset.initialized) {
        widget.dataset.initialized = "true";

        FastCommentsUI(widget, {
          tenantId: "_e-mLAIkyCvB",
          urlId: widget.dataset.urlId,
          url: window.location.href
        });
      }
    });
  });
}

renderPosts();
setupFastComments();

function setupPostLinks() {
  document.querySelectorAll(".post-link").forEach(button => {
    button.addEventListener("click", async () => {
      const postId = button.dataset.postLink;

      const postUrl =
        `${window.location.origin}${window.location.pathname}#${postId}`;

      const label = button.querySelector(".post-link-text");

      try {
        await navigator.clipboard.writeText(postUrl);

        label.textContent = "Copied!";

        setTimeout(() => {
          label.textContent = "Copy Link";
        }, 1500);

      } catch (error) {
        label.textContent = "Copy failed";

        setTimeout(() => {
          label.textContent = "Copy Link";
        }, 2000);
      }
    });
  });
}
