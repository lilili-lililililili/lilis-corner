const feed = document.querySelector("#feed");
const count = document.querySelector("#entry-count");

function makeMedia(media) {
  if (!media) return "";
  let element = "";
  if (media.type === "image") {
    element = `<img src="${media.src}" alt="${media.alt || "Journal image"}" loading="lazy" onerror="this.style.display='none'">`;
  } else if (media.type === "video") {
    element = `<video controls preload="metadata" src="${media.src}">Your browser does not support video playback.</video>`;
  } else if (media.type === "embed") {
    element = `<iframe src="${media.src}" title="Embedded video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }
  return `<div class="entry-media">${element}${media.caption ? `<p class="caption">${media.caption}</p>` : ""}</div>`;
}

function renderPosts() {
  count.textContent = `${posts.length} little ${posts.length === 1 ? "entry" : "entries"}`;
  feed.innerHTML = posts.map((post, index) => `
    <article class="entry">
      <div class="entry-meta">
        <span class="entry-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="entry-date">${post.date || ""}</span>
        <span class="entry-tag">${post.category || "journal"}</span>
      </div>
      <div class="entry-content">
        <h3>${post.title || "Untitled entry"}</h3>
        ${post.text ? `<p>${post.text}</p>` : ""}
        ${makeMedia(post.media)}
        ${post.footer ? `<div class="entry-footer">${post.footer}</div>` : ""}
      </div>
    </article>
  `).join("");
}
renderPosts();
