const slug = new URLSearchParams(window.location.search).get("project");
const project = projects.find((item) => item.slug === slug);

if (!project) {
  document.querySelector("[data-project-not-found]").hidden = false;
  document.title = "Project not found | Owen Fang";
} else {
  const article = document.querySelector("[data-project-article]");
  article.hidden = false;
  document.title = `${project.title} | Owen Fang`;
  document.querySelector("[data-project-type]").textContent = project.type;
  document.querySelector("[data-project-year]").textContent = project.year;
  document.querySelector("[data-project-title]").textContent = project.title;

  const tags = document.querySelector("[data-project-tags]");
  project.tags.forEach((tag) => {
    const item = document.createElement("span");
    item.textContent = tag;
    tags.append(item);
  });

  const links = document.querySelector("[data-project-links]");
  const addLink = (label, url) => {
    const link = document.createElement("a");
    link.href = url;
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    links.append(link);
  };
  addLink(project.url.includes("github.com") ? "GitHub" : "Devpost", project.url);
  if (project.devpostUrl) addLink("Devpost", project.devpostUrl);

  const body = document.querySelector("[data-project-body]");
  if (projectPosts[project.slug]) {
    body.innerHTML = projectPosts[project.slug];
  } else {
    const paragraph = document.createElement("p");
    paragraph.textContent = project.description;
    body.append(paragraph);
  }
}
