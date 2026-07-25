const BloodBank = require("../models/BloodBank");

// Calculate distance between two coordinates (Haversine Formula)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in KM

  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

const getNearbyBloodBanks = async (lat, lng, bloodGroup) => {
  lat = parseFloat(lat);
  lng = parseFloat(lng);

  const bloodBanks = await BloodBank.find();
console.log("Total Blood Banks:", bloodBanks.length);

bloodBanks.forEach((bank) => {
  console.log("----------------");
  console.log("Name:", bank.name);
  console.log("Inventory:", bank.inventory);
  console.log("O+ Units:", bank.inventory["O+"]);
  console.log("Requested Blood Group:", bloodGroup);
});
  const nearbyBanks = bloodBanks
    .map((bank) => {
      const [bankLng, bankLat] = bank.location.coordinates;

      const distance = calculateDistance(
        lat,
        lng,
        bankLat,
        bankLng
      );

      return {
        name: bank.name,
        address: bank.address,
        phone: bank.phone,
        availableUnits: bank.inventory[bloodGroup] || 0,
        distance: Number(distance.toFixed(2)),
      };
    })
    .filter((bank) => bank.availableUnits > 0)
    .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

  return nearbyBanks;
};

module.exports = {
  getNearbyBloodBanks,
};