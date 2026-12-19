// Track currently opened building and floor tab
let activeBuildingId = null;
let activeFloorIndex = 0;

// Update the top-right "X/Y Working" counter across all floors
function updateHeaderCounter() {
  let totalFloors = 0;
  let workingFloors = 0;

  for (const building of BUILDINGS_DATA) {
    for (const floor of building.floors) {
      totalFloors++;
      if (floor.status === 'working') {
        workingFloors++;
      }
    }
  }

  const counterEl = document.getElementById('live-counter');
  counterEl.textContent = `${workingFloors}/${totalFloors} Working`;
}

// Open bottom card when a building pin is clicked
function openBuildingCard(buildingId) {
  activeBuildingId = buildingId;
  activeFloorIndex = 0;

  const cardEl = document.getElementById('building-card');
  cardEl.classList.remove('hidden');
  renderBuildingCard();
}

// Render floor tabs and details inside the bottom card
function renderBuildingCard() {
  const building = BUILDINGS_DATA.find(b => b.id === activeBuildingId);
  if (!building) return;

  // Set building header
  document.getElementById('card-faculty').textContent = building.faculty;
  document.getElementById('card-title').textContent = building.name;

  // Build floor tab buttons
  const tabsContainer = document.getElementById('floor-tabs');
  tabsContainer.innerHTML = '';

  building.floors.forEach((floor, index) => {
    const btn = document.createElement('button');
    const isSelected = index === activeFloorIndex;
    const dotColor = STATUS_CONFIG[floor.status].pinColor;

    btn.className = isSelected
      ? 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white whitespace-nowrap'
      : 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-200 text-gray-700 whitespace-nowrap';

    btn.innerHTML = `<span class="w-2 h-2 rounded-full ${dotColor}"></span>${floor.floorName}`;
    btn.onclick = () => {
      activeFloorIndex = index;
      renderBuildingCard();
    };
    tabsContainer.appendChild(btn);
  });

  // Fill selected floor details
  const currentFloor = building.floors[activeFloorIndex];
  const statusStyle = STATUS_CONFIG[currentFloor.status];

  document.getElementById('floor-photo').src = currentFloor.photo;
  document.getElementById('floor-location').textContent = currentFloor.locationNote;
  document.getElementById('floor-peak-info').textContent = currentFloor.peakHourNote;

  const badgeEl = document.getElementById('floor-status-badge');
  badgeEl.textContent = statusStyle.label;
  badgeEl.className = `text-xs px-2.5 py-0.5 rounded-full font-bold ${statusStyle.badgeClass}`;

  const updatedEl = document.getElementById('floor-last-updated');
  updatedEl.textContent = currentFloor.lastUpdated
    ? `Last verified: ${new Date(currentFloor.lastUpdated).toLocaleString()}`
    : 'Not verified yet';
}

// Setup filter bar and close button events
function setupUIEvents() {
  // Close card button
  document.getElementById('close-card-btn').addEventListener('click', () => {
    document.getElementById('building-card').classList.add('hidden');
    activeBuildingId = null;
  });

  // Faculty filter buttons
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.className = 'filter-btn bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs font-medium';
      });
      btn.className = 'filter-btn bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium';

      currentFilter = btn.dataset.filter;
      refreshApp();
    });
  });
}