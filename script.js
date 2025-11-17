const projects = [
  {
    title: "Exempelprojekt",
    description: "En enkel liten webbsida för att visa ett projekt.",
    link: "projects/exempel/proj_index.html"
  }
];

const container = document.getElementById("project-list");

projects.forEach(p => {
  const article = document.createElement("article");

  article.innerHTML = `
    <h3>${p.title}</h3>
    <p>${p.description}</p>
    <a href="${p.link}" target="_blank">Se projekt</a>
  `;

  container.appendChild(article);
});

