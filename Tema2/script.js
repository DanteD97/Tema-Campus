let dataStore = [];

async function fetchData() {
    const container = document.getElementById('resource-container');
    try {
        const response = await fetch('data/resources.json');
        const json = await response.json();
        dataStore = json.resources;
        render(dataStore);
    } catch (err) {
        container.innerHTML = "<p>Eroare la încărcarea datelor.</p>";
    }
}

function render(items) {
    const container = document.getElementById('resource-container');
    container.innerHTML = '';

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <small style="text-transform: uppercase; color: var(--primary); font-weight: bold;">${item.type}</small>
            <h3>${item.name}</h3>
            <p>📍 ${item.location}</p>
            <p>⏰ ${item.program}</p>
            <div style="margin-top:10px">
                ${item.tags.map(t => `<span class="tag">#${t}</span>`).join('')}
            </div>
        `;
        container.appendChild(card);
    });
}

function filterData(category, event) {
    // Update butoane UI
    document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');

    // Filtrare propriu-zisă
    const filtered = category === 'all' 
        ? dataStore 
        : dataStore.filter(i => i.type === category);
    
    render(filtered);
}

window.onload = fetchData;