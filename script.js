const experience = [
  {
    role: "Undergraduate Research Assistant",
    organization: "Virginia Tech",
    period: "Aug 2025 - Present",
    location: "Blacksburg, VA",
    summary:
      "Engineering low-latency LLM conversation agents and study infrastructure for human-centered AI research.",
    highlights: [
      "Built a Python conversation agent using Gemini real-time APIs for sub-300ms context-aware responses and 20% lower perceived delay.",
      "Designed empathetic and cognitive-empathy response modes to compare effects on user behavior and physiological responses.",
      "Built a data pipeline for a 72-participant controlled study and won the People's Choice Award at the 2026 CHCI Student Research Symposium.",
    ],
    posterLabel: "CHCI Research Poster",
    posterUrl: "assets/chci-research-poster-2026.pdf",
  },
  {
    role: "Undergraduate Researcher",
    organization: "Cal Poly Pomona",
    period: "May 2026 - Present",
    location: "Los Angeles, CA",
    summary:
      "Conducting NSF-funded graph theory research on metric basis reconfiguration graphs for Cartesian products of complete graphs.",
    highlights: [
      "Developing Python and SageMath softwares to compute and visualize graph reconfigurations.",
      "Scaling visualizations and search across graphs with 100+ vertices.",
    ],
    posterLabel: "REU Research Poster",
    posterUrl: "assets/reu-research-poster-2026.pdf",
  },
];

const projectsContainer = document.querySelector("[data-projects]");
const experienceContainer = document.querySelector("[data-experience]");
const profilePhotoButton = document.querySelector(".profile-photo");
const profilePhoto = document.querySelector(".profile-photo img");

function renderProjects() {
  projectsContainer.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
          <div class="project-meta">
            <span>${project.type}</span>
            <span>
              <span class="project-dot" style="background: ${project.color}"></span>
              ${project.year}
            </span>
          </div>
          <h3><a class="project-card-title-link" href="project.html?project=${project.slug}">${project.title}</a></h3>
          <p>${project.description}</p>
          <div class="project-tags">
            ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <div class="project-links">
            <a class="project-link" href="${project.url}" aria-label="Open ${project.title}${project.devpostUrl ? " on GitHub" : ""}">
              ${project.devpostUrl ? "GitHub" : "Open project"}
              <span aria-hidden="true">-&gt;</span>
            </a>
            ${project.devpostUrl ? `<a class="project-link" href="${project.devpostUrl}" aria-label="Open ${project.title} on Devpost">Devpost <span aria-hidden="true">-&gt;</span></a>` : ""}
          </div>
        </article>
      `,
    )
    .join("");
}

function renderExperience() {
  experienceContainer.innerHTML = experience
    .map(
      (item) => `
        <article class="experience-item">
          <div class="experience-period">${item.period}</div>
          <div class="experience-body">
            <div class="experience-header">
              <h3>${item.role} <span>at ${item.organization}</span></h3>
              <span class="experience-location">${item.location}</span>
            </div>
            <p>${item.summary}</p>
            <ul class="experience-highlights">
              ${item.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}
            </ul>
            <a class="project-link experience-poster-link" href="${item.posterUrl}" target="_blank" rel="noopener noreferrer" aria-label="Open ${item.posterLabel} PDF in a new tab">
              ${item.posterLabel} (PDF)
              <span aria-hidden="true">-&gt;</span>
            </a>
          </div>
        </article>
      `,
    )
    .join("");
}

profilePhotoButton.addEventListener("click", () => {
  const showingPrimary = profilePhoto.src.includes(profilePhoto.dataset.primarySrc);
  profilePhoto.src = showingPrimary
    ? profilePhoto.dataset.altSrc
    : profilePhoto.dataset.primarySrc;
  profilePhoto.alt = showingPrimary
    ? profilePhoto.dataset.altAlt
    : profilePhoto.dataset.primaryAlt;
});

renderProjects();
renderExperience();
