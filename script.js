// Load semua drama
fetch('dramas.json')
  .then(response => response.json())
  .then(data => {
    displayDramas(data);         // semua drama
    displayRecommendations(data); // rekomendasi
  });

// Fungsi tampilkan semua drama
function displayDramas(dramas) {
    const container = document.getElementById('all-dramas');
    container.innerHTML = '';
    dramas.forEach(d => {
        container.innerHTML += `
            <div class="drama">
                <h3>${d.title}</h3>
                <p>${d.description}</p>
                <a href="${d.video}" target="_blank">Tonton</a>
            </div>
        `;
    });
}

// Fungsi tampilkan rekomendasi
function displayRecommendations(dramas) {
    const container = document.getElementById('recommended');
    container.innerHTML = '';
    dramas.filter(d => d.recommend).forEach(d => {
        container.innerHTML += `
            <div class="drama">
                <h4>${d.title}</h4>
                <p>${d.description}</p>
                <a href="${d.video}" target="_blank">Tonton</a>
            </div>
        `;
    });
}

// Fungsi pencarian drama
function searchDrama(keyword) {
    fetch('dramas.json')
      .then(res => res.json())
      .then(data => {
          const results = data.filter(d => d.title.toLowerCase().includes(keyword.toLowerCase()));
          displayDramas(results);
      });
}