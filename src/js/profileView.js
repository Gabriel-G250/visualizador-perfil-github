const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
})[character]);

export const showLoading = (container) => {
    container.innerHTML = `
        <div class="profile-card loading" role="status" aria-live="polite">
            <span class="loading-spinner" aria-hidden="true"></span>
            <span>Carregando perfil...</span>
        </div>
    `;
};

export const renderProfile = (container, userData, userRepos) => {
    const name = userData.name || userData.login;
    const bio = userData.bio || "Não possui Bio cadastrada.";

    const repositoriesHTML = userRepos && userRepos.length > 0 ? userRepos.map(repo => `
        <a href="${repo.html_url}" target="_blank">
            <div class="repository-card">
                <h3 title="${escapeHTML(repo.name)}">${escapeHTML(repo.name)}</h3>
                <div class="repository-stats">
                    <span>⭐ Stars: ${escapeHTML(repo.stargazers_count)}</span>
                    <span>🍴 Forks: ${escapeHTML(repo.forks_count)}</span>
                    <span>👀 Watchers: ${escapeHTML(repo.watchers_count)}</span>
                    <span>💻 Linguagem: ${escapeHTML(repo.language || "Não informado")}</span>
                </div>
            </div>
        </a>
    `).join("") : `<p>Nenhum repositório encontrado.</p>`;

    container.innerHTML = `
        <div class="profile-card">
            <img src="${escapeHTML(userData.avatar_url)}" alt="Avatar de ${escapeHTML(name)}" class="profile-avatar">
            <div>
                <h2>${escapeHTML(name)}</h2>
                <p>${escapeHTML(bio)}</p>
            </div>
        </div>
        <div class="profile-counter">
            <div class="followers card-counter">
                <h4>👥Seguidores</h4>
                <span>${escapeHTML(userData.followers)}</span>
            </div>
            <div class="following card-counter">
                <h4>👥Seguindo</h4>
                <span>${escapeHTML(userData.following)}</span>
            </div>
        </div>

        <div class="profile-repositories">
            <h2>Repositórios</h2>
            <div class="repositories">${repositoriesHTML}</div>
        </div>
    `;
};
