// Global filter state
let currentFilter = 'All';

// Refresh both map pins and header counter
function refreshApp() {
  updateHeaderCounter();
  renderMapPins();
}

// Update status for the currently selected floor (Member 2 hooks DB update here)
function changeFloorStatus(newStatus) {
  const building = BUILDINGS_DATA.find(b => b.id === activeBuildingId);
  if (!building) return;

  building.floors[activeFloorIndex].status = newStatus;
  refreshApp();
  renderBuildingCard();
}

// Start application
initMap();
setupUIEvents();
refreshApp();