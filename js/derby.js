// TRİBÜN — derby.js
// Derbi sayfası: taraftar oylaması ve yorum alanı (localStorage destekli)

(function () {
  const VOTE_KEY = "tribun_derby_votes_v1";
  const POSTS_KEY = "tribun_derby_posts_v1";

  const DEFAULT_VOTES = { home: 44, draw: 21, away: 35, userChoice: null };

  function loadVotes() {
    try {
      return { ...DEFAULT_VOTES, ...JSON.parse(localStorage.getItem(VOTE_KEY) || "{}") };
    } catch (_) {
      return { ...DEFAULT_VOTES };
    }
  }

  function renderVotes() {
    const state = loadVotes();
    const total = state.home + state.draw + state.away;
    const pHome = Math.round((state.home / total) * 100);
    const pDraw = Math.round((state.draw / total) * 100);
    const pAway = Math.max(0, 100 - pHome - pDraw);

    const countEl = document.getElementById("derby-vote-count");
    if (countEl) countEl.textContent = `${total} taraftar oy kullandı`;

    const pie = document.getElementById("derby-vote-pie");
    if (pie) {
      pie.classList.remove("derby-empty");
      pie.style.setProperty("--first", `${pHome}%`);
      pie.style.setProperty("--second", `${pHome + pDraw}%`);
    }

    const map = { home: pHome, draw: pDraw, away: pAway };
    document.querySelectorAll("[data-vote-percent]").forEach((el) => {
      const k = el.dataset.votePercent;
      el.textContent = `%${map[k] ?? 0}`;
    });

    document.querySelectorAll("[data-derby-vote]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.derbyVote === state.userChoice ? "true" : "false");
    });
  }

  function renderPosts() {
    const listEl = document.getElementById("derby-posts");
    if (!listEl) return;
    let posts = [];
    try {
      posts = JSON.parse(localStorage.getItem(POSTS_KEY) || "[]");
    } catch (_) {}

    if (!posts.length) {
      posts = [
        { nickname: "Kartal1903", body: "Dolmabahçe atmosferi belirleyici olur, 2-1 Beşiktaş." },
        { nickname: "AslanCimbom", body: "Hızlı geçişlerle 1-2 kazanırız." }
      ];
    }

    listEl.innerHTML = posts
      .map(
        (p) => `<li><strong>${p.nickname || "Taraftar"}</strong><p style="margin:0.25rem 0 0;">${p.body}</p></li>`
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const voteFieldset = document.getElementById("derby-vote-buttons");
    const postFieldset = document.getElementById("derby-post-fields");
    if (voteFieldset) voteFieldset.disabled = false;
    if (postFieldset) postFieldset.disabled = false;

    if (voteFieldset) {
      voteFieldset.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-derby-vote]");
        if (!btn) return;
        const choice = btn.dataset.derbyVote;
        const state = loadVotes();
        if (state.userChoice && state[state.userChoice] > 0) {
          state[state.userChoice] -= 1;
        }
        state[choice] = (state[choice] || 0) + 1;
        state.userChoice = choice;
        localStorage.setItem(VOTE_KEY, JSON.stringify(state));
        renderVotes();
      });
    }

    const form = document.getElementById("derby-post-form");
    const commentInput = document.getElementById("derby-comment");
    const countSpan = document.getElementById("derby-count");
    if (commentInput && countSpan) {
      commentInput.addEventListener("input", () => {
        countSpan.textContent = `${commentInput.value.length} / 280`;
      });
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nick = document.getElementById("derby-nickname")?.value.trim() || "Taraftar";
        const body = commentInput?.value.trim();
        if (!body) return;
        let posts = [];
        try {
          posts = JSON.parse(localStorage.getItem(POSTS_KEY) || "[]");
        } catch (_) {}
        posts.unshift({ nickname: nick, body });
        localStorage.setItem(POSTS_KEY, JSON.stringify(posts.slice(0, 30)));
        if (commentInput) commentInput.value = "";
        if (countSpan) countSpan.textContent = "0 / 280";
        renderPosts();
      });
    }

    renderVotes();
    renderPosts();
  });
})();
