// Status display config (Green, Yellow, Red)
const STATUS_CONFIG = {
  working: {
    label: 'Working',
    pinColor: 'bg-green-500',
    badgeClass: 'bg-green-100 text-green-800'
  },
  low: {
    label: 'Low Water',
    pinColor: 'bg-yellow-400',
    badgeClass: 'bg-yellow-100 text-yellow-800'
  },
  empty: {
    label: 'Empty / Broken',
    pinColor: 'bg-red-500',
    badgeClass: 'bg-red-100 text-red-800'
  }
};

// Building dataset (Member 2 & 4 will replace/sync this structure)
const BUILDINGS_DATA = [
  {
    id: 'bldg-fci',
    name: 'FCI Academic Building',
    faculty: 'FCI',
    lat: 2.9288,
    lng: 101.6411,
    floors: [
      {
        floorName: 'Ground Floor',
        locationNote: 'Main Lobby near Lift',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM (often crowded)',
        photo: 'https://placehold.co/400x200?text=FCI+Ground+Floor'
      },
      {
        floorName: 'Level 1',
        locationNote: 'Next to Computer Lab 2',
        status: 'low',
        peakHourNote: 'Peak hours: 10:00 AM - 1:00 PM (slow refill)',
        photo: 'https://placehold.co/400x200?text=FCI+Level+1'
      },
      {
        floorName: 'Level 2',
        locationNote: 'Corridor near Lecture Hall',
        status: 'empty',
        peakHourNote: 'Peak hours: Afternoon classes (2:00 PM - 5:00 PM)',
        photo: 'https://placehold.co/400x200?text=FCI+Level+2'
      }
    ]
  },
  {
    id: 'bldg-fcm',
    name: 'FCM Building',
    faculty: 'FCM',
    lat: 2.9265,
    lng: 101.6415,
    floors: [
      {
        floorName: 'Level 1',
        locationNote: 'Main Entrance Area',
        status: 'working',
        peakHourNote: 'Peak hours: 12:30 PM - 2:30 PM',
        photo: 'https://placehold.co/400x200?text=FCM+Level+1'
      },
      {
        floorName: 'Level 2',
        locationNote: 'Near Studio Rooms',
        status: 'working',
        peakHourNote: 'Peak hours: 3:00 PM - 5:00 PM',
        photo: 'https://placehold.co/400x200?text=FCM+Level+2'
      }
    ]
  },
  {
    id: 'bldg-lib',
    name: 'Siti Hasmah Digital Library',
    faculty: 'Library',
    lat: 2.9277,
    lng: 101.6428,
    floors: [
      {
        floorName: 'Ground Floor',
        locationNote: 'Near Restrooms',
        status: 'working',
        peakHourNote: 'Peak hours: Exam weeks (all day)',
        photo: 'https://placehold.co/400x200?text=Library+Ground'
      }
    ]
  },
  {
    id: 'bldg-hb1',
    name: 'HB1 Hostel Block',
    faculty: 'Hostels',
    lat: 2.9255,
    lng: 101.6442,
    floors: [
      {
        floorName: 'Ground Floor',
        locationNote: 'Common Pantry Area',
        status: 'low',
        peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM',
        photo: 'https://placehold.co/400x200?text=HB1+Pantry'
      }
    ]
  }
];