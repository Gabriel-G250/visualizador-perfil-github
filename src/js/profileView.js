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

export const renderProfile = (container, userData) => {
    const name = userData.name || userData.login;
    const bio = userData.bio || "Não possui Bio cadastrada.";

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
    `;
};
