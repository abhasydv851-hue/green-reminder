let plants = JSON.parse(localStorage.getItem("plants")) || [];

displayPlants();

function addPlant() {
  let name = plantName.value;
  let type = plantType.value;
  let days = parseInt(waterDays.value);
  let sun = sunlight.value;

  if (!name || !type || !days || !sun) {
    alert("Fill all fields");
    return;
  }

  let today = new Date();

  let nextWater = new Date();
  nextWater.setDate(today.getDate() + days);

  let sunDays = sun === "High" ? 1 : sun === "Medium" ? 2 : 3;
  let nextSun = new Date();
  nextSun.setDate(today.getDate() + sunDays);

  let plant = {
    name, type, days, sun,
    nextWater: nextWater.toDateString(),
    nextSun: nextSun.toDateString()
  };

  plants.push(plant);
  localStorage.setItem("plants", JSON.stringify(plants));
  displayPlants();
}

function displayPlants() {
  plantList.innerHTML = "";

  plants.forEach((p, i) => {
    let today = new Date().toDateString();
    let status = p.nextWater === today ? "red" : "green";

    plantList.innerHTML += `
      <div class="plant-card ${status}">
        <b>${p.name}</b> (${p.type})<br>
        💧 Every ${p.days} days<br>
        ☀ ${p.sun}<br>
        📅 Water: ${p.nextWater}<br>
        🌞 Sunlight: ${p.nextSun}<br>
        <small>Tip: ${getTip(p.sun)}</small>

        <div class="card-buttons">
          <button onclick="watered(${i})">💦 Watered</button>
          <button onclick="removePlant(${i})">❌ Delete</button>
        </div>
      </div>
    `;
  });
}

function watered(i) {
  let today = new Date();
  today.setDate(today.getDate() + plants[i].days);
  plants[i].nextWater = today.toDateString();
  localStorage.setItem("plants", JSON.stringify(plants));
  displayPlants();
}

function removePlant(i) {
  plants.splice(i, 1);
  localStorage.setItem("plants", JSON.stringify(plants));
  displayPlants();
}

function getTip(sun) {
  if (sun === "Low") return "Keep away from direct sunlight.";
  if (sun === "Medium") return "Place near window with indirect light.";
  return "Bright sunlight needed. Avoid shade.";
}



