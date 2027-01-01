// Reparteix un compte entre diverses persones.
// Treballem en cèntims per evitar errors amb els decimals.
function reparteix(importTotal, persones, propina = 0) {
  if (!Number.isFinite(importTotal) || importTotal <= 0) {
    throw new Error("L'import ha de ser més gran que zero.");
  }
  if (!Number.isInteger(persones) || persones < 1 || persones > 100) {
    throw new Error("El nombre de persones ha de ser entre 1 i 100.");
  }
  if (!Number.isFinite(propina) || propina < 0) {
    throw new Error("La propina no pot ser negativa.");
  }

  const totalCentims = Math.round(importTotal * (100 + propina));
  const part = Math.floor(totalCentims / persones);
  const sobrants = totalCentims % persones;
  const parts = Array.from({ length: persones }, (_, i) =>
    (part + (i < sobrants ? 1 : 0)) / 100
  );
  return { total: totalCentims / 100, parts };
}

// Permet fer servir la funció des de les proves (Node.js).
if (typeof module !== "undefined") {
  module.exports = { reparteix };
}
