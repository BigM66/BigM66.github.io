const username = "BigM66";
const container = document.getElementById("projects");

async function loadRepos() {
    try {
        const res = await fetch(`https://api.github.com/users/${username}/repos`);
        const repos = await res.json();

        container.innerHTML = repos.map(repo => `
            <div class="project-card">
                <h3>${repo.name}</h3>
                <p>${repo.description || "No description available."}</p>
                <a href="${repo.html_url}" target="_blank">View on GitHub</a>
            </div>
        `).join("");

    } catch (err) {
        container.innerHTML = "<p>Failed to load repositories.</p>";
    }
}

loadRepos();
