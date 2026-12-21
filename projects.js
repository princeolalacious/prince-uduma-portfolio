/* ===== EDIT YOUR PROJECTS HERE =====
   Leave demo or repo as "" to hide that button. */
const projects = [
  {
    title: "Meal Recipe Finder",
    summary:
      "A recipe finder that helps people decide what to cook by dish, ingredient or category, or with a 'Surprise me' random pick. Integrates TheMealDB API, with live recipe search, a food news feed and email signup. Built with HTML, CSS and JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    hosting: "Vercel",
    image: "image/mealrecipe.png",
    demo: "https://healthy-meal-recipe.vercel.app/",
    repo: "https://github.com/princeolalacious/meal-recipe",
  },
  {
    title: "CineHub: Movie Discovery App",
    summary:
      "A movie discovery app for finding trending films, watching trailers and tracking box office hits. Features real-time search by title or actor, genre/year/rating filters, and a personal favorites watchlist. Built with React (Vite), Tailwind CSS and the TMDB API.",
    stack: ["React", "Vite", "Tailwind CSS"],
    hosting: "Netlify",
    image: "image/cinecrush.png",
    demo: "https://cinecrush.netlify.app/",
    repo: "https://github.com/princeolalacious/CineCrushmovie",
  },

  {
    title: "Planetary Facts",
    summary:
      "A responsive, NASA-sourced reference for comparing planets in our solar system, with search and Theme switch mode. Built collaboratively by an 11-member TSA Frontend Academy team using Git/GitHub.",
    stack: ["HTML", "CSS", "JavaScript"],
    hosting: "Netlify",
    image: "image/planetary.png",
    demo: "https://Planetaryfacts-grp12.netlify.app",
    repo: "https://github.com/princeolalacious/TSA-GROUP-12",
  },

  {
    title: "DevEvent",
    summary:
      "A hub for discovering and submitting tech events. Solves the problem of scattered hackathon, meetup and conference listings by bringing them into one searchable place, with a community event submission form. Built with Next.js, using the Confs.tech open dataset.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Cloudinary", "Posthog"],
    hosting: "Vercel",
    image: "image/devEvent.png",
    demo: "https://dev-events-seven-alpha.vercel.app/",
    repo: "https://github.com/princeolalacious/dev-events",
  },
];

function renderProject(p, i) {
  const num = String(i + 1).padStart(2, "0");

  const chips = p.stack.map((item) => `<li>${item}</li>`).join("");

  const links = [
    p.demo
      ? `<a class="lets_connect" href="${p.demo}" target="_blank" rel="noopener noreferrer">Live Demo</a>`
      : "",
    p.repo
      ? `<a class="download_cv" href="${p.repo}" target="_blank" rel="noopener noreferrer">GitHub</a>`
      : "",
  ].join("");

  return `
    <li class="project_item">
      <article class="project_card">
        <figure class="project_preview">
          <img src="${p.image}" alt="${p.title} preview" loading="lazy" />
        </figure>
        <div class="project_card_body">
          <span class="project_num">${num}</span>
          <h3 class="project_title">${p.title}</h3>
          <p class="project_summary">${p.summary}</p>
          <ul class="chips project_stack" aria-label="Technologies used">${chips}</ul>
          <div class="project_card_footer">
            <p class="project_hosting">Deployed on ${p.hosting}</p>
            <div class="project_actions">${links}</div>
          </div>
        </div>
      </article>
    </li>`;
}

export function initProjects() {
  const list = document.getElementById("projectList");
  if (!list) return;

  list.innerHTML = projects.map(renderProject).join("");

  list.addEventListener(
    "error",
    (e) => {
      if (e.target.tagName === "IMG") e.target.classList.add("is-missing");
    },
    true,
  );
}
