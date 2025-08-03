const express = require('express');
const router = express.Router();
const aircraftData = require('../data/aircraftData');

// Get all aircraft (list only)
router.get('/aircraft', (req, res) => {
  try {
    const aircraftList = aircraftData.map(aircraft => ({
      id: aircraft.id,
      name: aircraft.name
    }));
    res.json(aircraftList);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch aircraft list' });
  }
});

// Get specific aircraft data
router.get('/aircraft/:id', (req, res) => {
  try {
    const aircraft = aircraftData.find(a => a.id === req.params.id);
    if (!aircraft) {
      return res.status(404).json({ error: 'Aircraft not found' });
    }
    res.json(aircraft);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch aircraft data' });
  }
});

// Calculate mass and balance
router.post('/calculate', (req, res) => {
  try {
    const { aircraftId, loadingData } = req.body;
    
    // Find the aircraft
    const aircraft = aircraftData.find(a => a.id === aircraftId);
    if (!aircraft) {
      return res.status(404).json({ error: 'Aircraft not found' });
    }
    
    // Perform mass and balance calculation
    let totalMoment = 0;
    let totalWeight = 0;
    
    // Calculate total weight and moment
    for (const point of aircraft.loadingPoints) {
      const weight = loadingData[point.id] || 0;
      if (weight < point.minWeight || weight > point.maxWeight) {
        return res.status(400).json({ 
          error: `Invalid weight for ${point.name}. Must be between ${point.minWeight} and ${point.maxWeight}.` 
        });
      }
      
      totalWeight += weight;
      totalMoment += weight * point.arm;
    }
    
    // Check weight limits
    if (totalWeight > aircraft.maxGrossWeight) {
      return res.status(400).json({ 
        error: `Total weight exceeds maximum gross weight of ${aircraft.maxGrossWeight}` 
      });
    }
    
    if (totalWeight < aircraft.minWeight) {
      return res.status(400).json({ 
        error: `Total weight below minimum weight of ${aircraft.minWeight}` 
      });
    }
    
    // Calculate CG position
    const cgPosition = totalMoment / totalWeight;
    
    // Check CG limits
    const isWithinLimits = cgPosition >= aircraft.cgRange.min && cgPosition <= aircraft.cgRange.max;
    
    res.json({
      totalWeight,
      totalMoment,
      cgPosition,
      isWithinLimits,
      limits: aircraft.cgRange
    });
  } catch (error) {
    res.status(500).json({ error: 'Calculation failed' });
  }
});

module.exports = router;
