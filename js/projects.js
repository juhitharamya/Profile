fetch("data/projects.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("projectCards");

    data.forEach(project => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <h3>${project.title}</h3>
        <p><b>Tech:</b> ${project.tech}</p>
        <p>${project.description}</p>
      `;
      container.appendChild(div);
    });
  });
