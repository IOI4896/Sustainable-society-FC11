let mapInstance = null;
let markersLayer = null;

// Initialize Leaflet map centered on MMU Cyberjaya
function initMap() {
  mapInstance = L.map('map').setView([2.9278, 101.6419], 17);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(mapInstance);

  markersLayer = L.layerGroup().addTo(mapInstance);

 
}

// Decide building pin color based on all its floors
function getBuildingOverallStatus(floors) {
  const allWorking = floors.every(f => f.status === 'working');
  if (allWorking) return 'working';

  const allEmpty = floors.every(f => f.status === 'empty');
  if (allEmpty) return 'empty';

  return 'low';
}

// Draw building pins on the map based on active filter
function renderMapPins() {
  markersLayer.clearLayers();

  for (const building of BUILDINGS_DATA) {
    // Apply category / availability filter
    if (currentFilter === 'Working') {
      const hasWater = building.floors.some(f => f.status === 'working');
      if (!hasWater) continue;
    } else if (currentFilter !== 'All' && building.category !== currentFilter) {
      continue;
    }

    // Create colored pill icon showing building name and floor count
    const overallStatus = getBuildingOverallStatus(building.floors);
    const pinColor = STATUS_CONFIG[overallStatus].pinColor;

    const customIcon = L.divIcon({
      className: '',
      html: `
        <div class="${pinColor} w-max -translate-x-1/2 -translate-y-1/2 px-2 h-7 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white text-xs font-bold whitespace-nowrap">
          ${building.shortName} · ${building.floors.length}F
        </div>
      `,
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });

    const marker = L.marker([building.lat, building.lng], { icon: customIcon });
    marker.on('click', () => openBuildingCard(building.id));
    marker.addTo(markersLayer);
  }
}