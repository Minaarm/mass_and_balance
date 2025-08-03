// Aircraft data for Mass and Balance calculations
const aircraftData = [
  {
    id: 'piper-cherokee-140',
    name: 'Piper Cherokee 140',
    maxGrossWeight: 2450,
    minWeight: 1400,
    cgRange: {
      min: 85,
      max: 95
    },
    loadingPoints: [
      {
        id: 'pilot',
        name: 'Pilot & Front Passenger',
        arm: 85.5,
        minWeight: 0,
        maxWeight: 500
      },
      {
        id: 'rear-passenger',
        name: 'Rear Passenger',
        arm: 118.1,
        minWeight: 0,
        maxWeight: 350
      },
      {
        id: 'baggage',
        name: 'Baggage Area',
        arm: 140.5,
        minWeight: 0,
        maxWeight: 150
      },
      {
        id: 'fuel',
        name: 'Fuel (Usable)',
        arm: 95.0,
        minWeight: 0,
        maxWeight: 180
      }
    ]
  },
  {
    id: 'piper-cherokee-150',
    name: 'Piper Cherokee 150',
    maxGrossWeight: 2450,
    minWeight: 1400,
    cgRange: {
      min: 85,
      max: 95
    },
    loadingPoints: [
      {
        id: 'pilot',
        name: 'Pilot & Front Passenger',
        arm: 85.5,
        minWeight: 0,
        maxWeight: 500
      },
      {
        id: 'rear-passenger',
        name: 'Rear Passenger',
        arm: 118.1,
        minWeight: 0,
        maxWeight: 350
      },
      {
        id: 'baggage',
        name: 'Baggage Area',
        arm: 140.5,
        minWeight: 0,
        maxWeight: 150
      },
      {
        id: 'fuel',
        name: 'Fuel (Usable)',
        arm: 95.0,
        minWeight: 0,
        maxWeight: 180
      }
    ]
  },
  {
    id: 'piper-cherokee-160',
    name: 'Piper Cherokee 160',
    maxGrossWeight: 2500,
    minWeight: 1400,
    cgRange: {
      min: 85,
      max: 95
    },
    loadingPoints: [
      {
        id: 'pilot',
        name: 'Pilot & Front Passenger',
        arm: 85.5,
        minWeight: 0,
        maxWeight: 500
      },
      {
        id: 'rear-passenger',
        name: 'Rear Passenger',
        arm: 118.1,
        minWeight: 0,
        maxWeight: 350
      },
      {
        id: 'baggage',
        name: 'Baggage Area',
        arm: 140.5,
        minWeight: 0,
        maxWeight: 150
      },
      {
        id: 'fuel',
        name: 'Fuel (Usable)',
        arm: 95.0,
        minWeight: 0,
        maxWeight: 200
      }
    ]
  },
  {
    id: 'piper-cherokee-180',
    name: 'Piper Cherokee 180',
    maxGrossWeight: 2700,
    minWeight: 1500,
    cgRange: {
      min: 84,
      max: 94
    },
    loadingPoints: [
      {
        id: 'pilot',
        name: 'Pilot & Front Passenger',
        arm: 85.5,
        minWeight: 0,
        maxWeight: 500
      },
      {
        id: 'rear-passenger',
        name: 'Rear Passenger',
        arm: 118.1,
        minWeight: 0,
        maxWeight: 350
      },
      {
        id: 'baggage',
        name: 'Baggage Area',
        arm: 140.5,
        minWeight: 0,
        maxWeight: 200
      },
      {
        id: 'fuel',
        name: 'Fuel (Usable)',
        arm: 95.0,
        minWeight: 0,
        maxWeight: 240
      }
    ]
  },
  {
    id: 'cessna-150',
    name: 'Cessna 150',
    maxGrossWeight: 1600,
    minWeight: 1000,
    cgRange: {
      min: 35,
      max: 45
    },
    loadingPoints: [
      {
        id: 'pilot',
        name: 'Pilot & Front Passenger',
        arm: 39,
        minWeight: 0,
        maxWeight: 500
      },
      {
        id: 'rear-passenger',
        name: 'Rear Passenger',
        arm: 70.8,
        minWeight: 0,
        maxWeight: 350
      },
      {
        id: 'baggage',
        name: 'Baggage Area',
        arm: 95.8,
        minWeight: 0,
        maxWeight: 100
      },
      {
        id: 'fuel',
        name: 'Fuel (Usable)',
        arm: 50.5,
        minWeight: 0,
        maxWeight: 80
      }
    ]
  },
  {
    id: 'cessna-172',
    name: 'Cessna 172',
    maxGrossWeight: 2450,
    minWeight: 1400,
    cgRange: {
      min: 35,
      max: 45
    },
    loadingPoints: [
      {
        id: 'pilot',
        name: 'Pilot & Front Passenger',
        arm: 37,
        minWeight: 0,
        maxWeight: 500
      },
      {
        id: 'rear-passenger',
        name: 'Rear Passenger',
        arm: 70.8,
        minWeight: 0,
        maxWeight: 350
      },
      {
        id: 'baggage',
        name: 'Baggage Area',
        arm: 95.8,
        minWeight: 0,
        maxWeight: 120
      },
      {
        id: 'fuel',
        name: 'Fuel (Usable)',
        arm: 50.5,
        minWeight: 0,
        maxWeight: 180
      }
    ]
  },
  {
    id: 'cessna-182',
    name: 'Cessna 182',
    maxGrossWeight: 2950,
    minWeight: 1600,
    cgRange: {
      min: 35,
      max: 45
    },
    loadingPoints: [
      {
        id: 'pilot',
        name: 'Pilot & Front Passenger',
        arm: 37,
        minWeight: 0,
        maxWeight: 500
      },
      {
        id: 'rear-passenger',
        name: 'Rear Passenger',
        arm: 70.8,
        minWeight: 0,
        maxWeight: 350
      },
      {
        id: 'baggage',
        name: 'Baggage Area',
        arm: 95.8,
        minWeight: 0,
        maxWeight: 200
      },
      {
        id: 'fuel',
        name: 'Fuel (Usable)',
        arm: 50.5,
        minWeight: 0,
        maxWeight: 320
      }
    ]
  }
];

module.exports = aircraftData;
