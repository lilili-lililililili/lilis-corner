
const feed = document.querySelector("#journal-feed");

function makeMedia(media) {
  if (!media) return "";

  if (media.type === "image") {
    return `
      <div class="entry-media">
        <img src="${media.src}" alt="${media.alt || "Journal image"}" loading="lazy">
        ${media.caption ? `<p class="caption">${media.caption}</p>` : ""}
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
        <iframe src="${media.src}" title="Embedded video" allowfullscreen></iframe>
      </div>
    `;
  }

  return "";
}

function renderPosts() {
  feed.innerHTML = posts.map(post => `
    <article class="entry">
      <div class="entry-date">${post.date || ""}</div>
      ${makeMedia(post.media)}
      ${post.intro ? `<p class="entry-intro"><strong>${post.intro}</strong></p>` : ""}

${post.credit ? `<p class="entry-credit"><em>${post.credit}</em></p>` : ""}

${post.details ? `
  <ul class="entry-details">
    ${post.details.map(item => `<li>${item}</li>`).join("")}
  </ul>
` : ""}
    </article>
  `).join("");
}

renderPosts();
