const supabaseClient = window.supabase.createClient(
  'https://bdppcekgxusmrgjvsttx.supabase.co',
  'sb_publishable_h0nI8Wx0_HWhDazBCslV8g_HsjZJcSa'
);

function getFloorStatusId(building, floor) {
  const floorSlug = floor.floorName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return `${building.id}-${floorSlug}`;
}

async function loadFloorStatuses() {
  const { data, error } = await supabaseClient
    .from('floor_status')
    .select('id, status, last_updated');

  if (error) {
    throw error;
  }

  const rowsById = new Map(data.map(row => [row.id, row]));

  for (const building of BUILDINGS_DATA) {
    for (const floor of building.floors) {
      const row = rowsById.get(getFloorStatusId(building, floor));

      if (row) {
        floor.status = row.status;
        floor.lastUpdated = row.last_updated;
      }
    }
  }
}

function subscribeToFloorStatuses() {
  return supabaseClient
    .channel('floor-status-changes')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'floor_status' },
      ({ new: row }) => {
        if (!row || !row.id) return;

        for (const building of BUILDINGS_DATA) {
          const floor = building.floors.find(
            item => getFloorStatusId(building, item) === row.id
          );

          if (floor) {
            floor.status = row.status;
            floor.lastUpdated = row.last_updated;
            refreshApp();

            if (activeBuildingId) {
              renderBuildingCard();
            }
            return;
          }
        }
      }
    )
    .subscribe(status => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        showBackendMessage('Live updates could not connect. Refresh the page to try again.');
      }
    });
}