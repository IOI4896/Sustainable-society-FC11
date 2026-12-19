// Global filter state
let currentFilter = 'All';

// Refresh both map pins and header counter
function refreshApp() {
  updateHeaderCounter();
  renderMapPins();
}

function showBackendMessage(message) {
  const messageEl = document.getElementById('backend-message');
  if (!messageEl) return;

  messageEl.textContent = message;
  messageEl.classList.remove('hidden');
}

function clearBackendMessage() {
  const messageEl = document.getElementById('backend-message');
  if (!messageEl) return;

  messageEl.textContent = '';
  messageEl.classList.add('hidden');
}

// Update status for the currently selected floor (Member 2 hooks DB update here)
async function changeFloorStatus(newStatus) {
  const building = BUILDINGS_DATA.find(item => item.id === activeBuildingId);
  if (!building) return;

  const floor = building.floors[activeFloorIndex];
  const floorId = getFloorStatusId(building, floor);
  const cooldownKey = `refillmap-last-update-${floorId}`;
  const lastUpdate = Number(localStorage.getItem(cooldownKey) || 0);
  const cooldownMs = 10 * 60 * 1000;
  const timeLeft = cooldownMs - (Date.now() - lastUpdate);

  if (timeLeft > 0) {
    const minutes = Math.ceil(timeLeft / 60000);
    showBackendMessage(`Please wait ${minutes} minute(s) before updating this floor again.`);
    return;
  }

  clearBackendMessage();

  try {
    const { data, error } = await supabaseClient
      .from('floor_status')
      .update({
        status: newStatus,
        last_updated: new Date().toISOString()
      })
      .eq('id', floorId)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Could not save floor status:', error);
      showBackendMessage('Could not save your update. Check your connection and try again.');
      return;
    }

    if (!data) {
      showBackendMessage('No matching floor was found in Supabase. Check that the seed rows were added.');
      return;
    }

    floor.status = data.status;
    floor.lastUpdated = data.last_updated;
    localStorage.setItem(cooldownKey, String(Date.now()));

    refreshApp();
    renderBuildingCard();
    clearBackendMessage();
  } catch (error) {
    console.error('Could not save floor status:', error);
    showBackendMessage('Could not connect to Supabase. Check your connection and try again.');
  }
}

// Start the map immediately so it remains usable if Supabase is unavailable.
async function startApp() {
  initMap();
  setupUIEvents();
  refreshApp();

  try {
    await loadFloorStatuses();
    refreshApp();
    subscribeToFloorStatuses();
  } catch (error) {
    console.error('Could not load floor statuses:', error);
    showBackendMessage('Could not load shared statuses. Showing the default data for now.');
  }
}

startApp();