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

// 13 campus locations mapped to all 38 photos in Place/
// NOTE: Replace all lat/lng values using the click helper in map.js
const BUILDINGS_DATA = [
  // ================= ACADEMIC BUILDINGS (5) =================
  {
    id: 'bldg-clc',
    shortName: 'CLC',
    name: 'Central Lecture Complex (CLC)',
    faculty: 'CLC',
    category: 'CLC',
    lat: 2.92746,
    lng: 101.64232,
     // TEMP coord
    
    floors: [
      {
        floorName: 'Ground Floor',
        locationNote: 'CLC Dispenser',
        status: 'working',
        peakHourNote: 'Peak hours: 10:00 AM - 4:00 PM',
        photo: 'Place/clc.jpeg'
      }
    ]
  },
  {
    id: 'bldg-faie',
    shortName: 'FAIE',
    name: 'FAIE Building',
    faculty: 'FAIE',
    category: 'FAIE',
    lat: 2.92640,
    lng: 101.64120,
     // TEMP coord //
    
    floors: [
      {
        floorName: 'Ground',
        locationNote: 'FAIE Ground Floor',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/FAIE_GFLOOR.jpg'
      },
      {
        floorName: 'Level 1',
        locationNote: 'FAIE 1st Floor',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/FAIE_1FLOOR.jpg'
      },
      {
        floorName: 'Level 2',
        locationNote: 'FAIE 2nd Floor',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/FAIE_2FLOOR.jpg'
      }
    ]
  },
  {
    id: 'bldg-fci',
    shortName: 'FCI',
    name: 'FCI Building',
    faculty: 'FCI',
    category: 'FCI',
    lat: 2.92868,
    lng: 101.64099,
    // TEMP coord
    
    floors: [
      {
        floorName: 'Ground',
        locationNote: 'FCI Ground Floor',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/Fci Ground floor.jpeg'
      },
      {
        floorName: 'Level 1',
        locationNote: 'FCI 1st Floor',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/Fci 1th floor.jpeg'
      },
      {
        floorName: 'Level 4',
        locationNote: 'FCI 4th Floor',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/Fci 4th floor.jpeg'
      }
    ]
  },
  {
    id: 'bldg-fcm',
    shortName: 'FCM',
    name: 'FCM Building',
    faculty: 'FCM',
    category: 'FCM',
    lat: 2.92616,
    lng: 101.64266,
    // TEMP coord
    
    floors: [
      {
        floorName: 'Ground (1)',
        locationNote: 'FCM Ground Floor - Spot 1',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/FCM ground floor 01.jpeg'
      },
      {
        floorName: 'Ground (2)',
        locationNote: 'FCM Ground Floor - Spot 2',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/FCM ground floor 02.jpeg'
      }
    ]
  },
  {
    id: 'bldg-fom',
    shortName: 'FOM',
    name: 'FOM Building',
    faculty: 'FOM',
    category: 'FOM',
    lat: 2.92966,
    lng: 101.64123,
    // TEMP coord
    
    floors: [
      {
        floorName: 'Ground',
        locationNote: 'FOM Ground Floor',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/FOM_GFLOOR.jpg'
      },
      {
        floorName: 'Level 1',
        locationNote: 'FOM 1st Floor',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/FOM_1FLOOR.jpg'
      },
      {
        floorName: 'Level 2',
        locationNote: 'FOM 2nd Floor',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/FOM_2FLOOR.jpg'
      }
    ]
  },

  // ================= COMMON / OTHER AREAS (4) =================
  {
    id: 'bldg-ips',
    shortName: 'IPS',
    name: 'IPS Building',
    faculty: 'IPS',
    category: 'Others',
    lat: 2.92876,
    lng: 101.64281,
    // TEMP coord
    
    floors: [
      {
        floorName: 'Level 1',
        locationNote: 'IPS Floor 1',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/IPS F01.jpeg'
      }
    ]
  },
  {
    id: 'bldg-lp',
    shortName: 'LP',
    name: 'Learning Point',
    faculty: 'Learning Point',
    category: 'Others',
    lat: 2.92778,
    lng: 101.64183,
    // TEMP coord
    
    floors: [
      {
        floorName: 'Spot 1',
        locationNote: 'Learning Point - Photo 1',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/learning point 01.jpeg'
      },
      {
        floorName: 'Spot 2',
        locationNote: 'Learning Point - Photo 2',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/learning point 02.jpeg'
      }
    ]
  },
  {
    id: 'bldg-badminton',
    shortName: 'Court',
    name: 'Outside Badminton Court',
    faculty: 'Sports Area',
    category: 'Others',
    lat: 2.92709,
    lng: 101.64303,
    // TEMP coord
    
    floors: [
      {
        floorName: 'Spot 1',
        locationNote: 'Outside Badminton Court - Photo 1',
        status: 'working',
        peakHourNote: 'Peak hours: Evening sports hours',
        photo: 'Place/Outside Badminton Court 01.jpg'
      },
      {
        floorName: 'Spot 2',
        locationNote: 'Outside Badminton Court - Photo 2',
        status: 'working',
        peakHourNote: 'Peak hours: Evening sports hours',
        photo: 'Place/Outside Badminton Court 02.jpg'
      }
    ]
  },
  {
    id: 'bldg-stad',
    shortName: 'STAD',
    name: 'STAD Building',
    faculty: 'STAD',
    category: 'Others',
    lat: 2.92545,
    lng: 101.64202,
    // TEMP coord
    
    floors: [
      {
        floorName: 'Level 1',
        locationNote: 'STAD 1st Floor',
        status: 'working',
        peakHourNote: 'Peak hours: 12:00 PM - 2:00 PM',
        photo: 'Place/STAD 1ST FLOOR.jpeg'
      }
    ]
  },

  // ================= HOSTELS (4) =================
  {
    id: 'bldg-hb1',
    shortName: 'HB1-A',
    name: 'HB1-A Hostel',
    faculty: 'Hostels',
    category: 'Hostels',
    lat: 2.92507,
    lng: 101.64534,
    // TEMP coord
    
    floors: [
      { floorName: 'Ground', locationNote: 'HB1-A F0', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB1-A F0.jpeg' },
      { floorName: 'Level 1', locationNote: 'HB1-A F01', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB1-A F01.jpeg' },
      { floorName: 'Level 2', locationNote: 'HB1-A F02', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB1-A F02.jpeg' },
      { floorName: 'Level 3', locationNote: 'HB1-A F03', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB1-A F03.jpeg' },
      { floorName: 'Level 4', locationNote: 'HB1-A F04', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB1-A F04.jpeg' }
    ]
  },
  {
    id: 'bldg-hb2',
    shortName: 'HB2-A',
    name: 'HB2-A Hostel',
    faculty: 'Hostels',
    category: 'Hostels',
    lat: 2.92527,
    lng: 101.64474,
    // TEMP coord
    
    floors: [
      { floorName: 'Ground', locationNote: 'HB2-A F0', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB2-A F0.jpeg' },
      { floorName: 'Level 1', locationNote: 'HB2-A F01', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB2-A F01.jpeg' },
      { floorName: 'Level 2', locationNote: 'HB2-A F02', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB2-A F02.jpeg' },
      { floorName: 'Level 3', locationNote: 'HB2-A F03', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB2-A F03.jpeg' },
      { floorName: 'Level 4', locationNote: 'HB2-A F04', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB2-A F04.jpeg' }
    ]
  },
  {
    id: 'bldg-hb3',
    shortName: 'HB3-A',
    name: 'HB3-A Hostel',
    faculty: 'Hostels',
    category: 'Hostels',

    lat: 2.92534,
    lng: 101.64379, // TEMP coord
    
    floors: [
      { floorName: 'Ground', locationNote: 'HB3-A GFLOOR', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB3-A GFLOOR.jpg' },
      { floorName: 'Level 1', locationNote: 'HB3-A LEVEL 1', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB3-A LEVEL1.jpg' },
      { floorName: 'Level 2', locationNote: 'HB3-A LEVEL 2', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB3-A LEVEL2.jpg' },
      { floorName: 'Level 3', locationNote: 'HB3-A LEVEL 3', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB3-A LEVEL3.jpg' },
      { floorName: 'Level 4', locationNote: 'HB3-A LEVEL 4', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB3-A LEVEL 4.jpg' }
    ]
  },
  {
    id: 'bldg-hb4',
    shortName: 'HB4-A',
    name: 'HB4-A Hostel',
    faculty: 'Hostels',
    category: 'Hostels',
    lat: 2.92585,
    lng: 101.64416,
    // TEMP coord
    
    floors: [
      { floorName: 'Ground', locationNote: 'HB4-A GFLOOR', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB4-A GFLOOR.jpg' },
      { floorName: 'Level 1', locationNote: 'HB4-A LEVEL 1', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB4-A LEVEL1.jpg' },
      { floorName: 'Level 2', locationNote: 'HB4-A LEVEL 2', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB4-A LEVEL2.jpg' },
      { floorName: 'Level 3', locationNote: 'HB4-A LEVEL 3', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB4-A LEVEL3.jpg' },
      { floorName: 'Level 4', locationNote: 'HB4-A LEVEL 4', status: 'working', peakHourNote: 'Peak hours: 8:00 PM - 11:00 PM', photo: 'Place/HB4-A LEVEL4.jpg' }
    ]
  }
];