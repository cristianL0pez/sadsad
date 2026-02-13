// Función para actualizar el reloj
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
    
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    document.getElementById('date').textContent = now.toLocaleDateString('en-US', options).toUpperCase();
}

// Función para cargar datos mockeados
async function loadMockData() {
    try {
        const response = await fetch('assets/js/data.json');
        const data = await response.json();
        
        const container = document.getElementById('mock-data');
        document.getElementById('system-node').textContent = `SYS_NODE: ${data.node}`;
        
        // Inyectar datos dinámicamente
        container.innerHTML = Object.entries(data).map(([key, val]) => `
            <div><span style="color: #666;">> ${key.toUpperCase()}:</span> ${val}</div>
        `).join('');
        
    } catch (error) {
        console.error("Error cargando mock data:", error);
    }
}

// Iniciar
setInterval(updateClock, 1000);
updateClock();
loadMockData();