document.addEventListener("DOMContentLoaded", () => {

  const map = L.map('map').setView([12.9716, 77.5946], 11);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);

  const purpleLine = L.polyline(purpleLineCoords, {
  color: '#a020f0',
  weight: 8,
  opacity: 0.9,
  dashArray: '10, 10'
}).addTo(map);

  const greenLine = L.polyline(greenLineCoords, {
  color: '#00ff7f',
  weight: 8,
  opacity: 0.9,
  dashArray: '10, 10'
}).addTo(map);

let offset = 0;

setInterval(() => {
  offset += 1;

  purpleLine.setStyle({
    dashOffset: offset
  });

  greenLine.setStyle({
    dashOffset: offset
  });

}, 50); // speed of flow

  let globalData = [];
  let markersLayer = L.layerGroup().addTo(map);

  const slider = document.getElementById("slider");
  const playBtn = document.getElementById("playBtn");

  let currentHour = 8;
  let interval = null;
  let isPlaying = false;

  async function loadData() {
    const data = await fetch('blr_metro_estimated.csv').then(res => res.text());
    const rows = data.trim().split('\n').slice(1);

    globalData = rows.map(row => {
      const [station, hour, ridership] = row.split(',');
      return {
        station: station.trim().toLowerCase(),
        hour: Number(hour),
        ridership: Number(ridership)
      };
    });
  }

  function getColor(value) {
    return value > 15000 ? 'red' :
           value > 8000  ? 'orange' :
           value > 3000  ? 'yellow' :
                           'blue';
  }

  function draw(hourSelected = 8) {
    markersLayer.clearLayers();

    globalData
      .filter(d => d.hour === hourSelected)
      .forEach(d => {
        const coords = stationCoords[d.station];
        if (!coords) return;

        L.circleMarker([coords.lat, coords.lon], {
          radius: Math.sqrt(d.ridership) / 5,
          color: getColor(d.ridership),
          fillOpacity: 0.7
        })
        .bindPopup(`${d.station}<br>${Math.round(d.ridership)}`)
        .addTo(markersLayer);
      });
  }

  slider.addEventListener("input", (e) => {
    currentHour = +e.target.value;
    draw(currentHour);
  });

  playBtn.addEventListener("click", () => {
    if (!isPlaying) {
      isPlaying = true;
      playBtn.innerText = "⏸ Pause";

      interval = setInterval(() => {
        currentHour = (currentHour + 1) % 24;
        slider.value = currentHour;
        draw(currentHour);
      }, 1000);

    } else {
      isPlaying = false;
      playBtn.innerText = "▶ Play";
      clearInterval(interval);
    }
  });

  loadData().then(() => {
    draw(8);
  });

});


const stationCoords = {
  // Purple Line
  "whitefield (kadugodi)": { lat: 12.9698, lon: 77.7499 },
  "hopefarm channasandra": { lat: 12.9716, lon: 77.7547 },
  "kadugodi tree park": { lat: 12.9756, lon: 77.7440 },
  "pattandur agrahara": { lat: 12.9768, lon: 77.7355 },
  "nallurhalli": { lat: 12.9790, lon: 77.7245 },
  "kundalahalli": { lat: 12.9855, lon: 77.7147 },
  "sri satya sai hospital": { lat: 12.9889, lon: 77.7090 },
  "kr puram": { lat: 12.9960, lon: 77.6960 },
  "garudacharpalya": { lat: 12.9986, lon: 77.6845 },
  "hoodi": { lat: 12.9996, lon: 77.6690 },
  "mahadevapura": { lat: 12.9918, lon: 77.6770 },
  "benniganahalli": { lat: 12.9935, lon: 77.6580 },
  "baiyappanahalli": { lat: 12.9908, lon: 77.6532 },
  "swami vivekananda road": { lat: 12.9853, lon: 77.6446 },
  "indiranagar": { lat: 12.9784, lon: 77.6408 },
  "halasuru": { lat: 12.9765, lon: 77.6256 },
  "trinity": { lat: 12.9735, lon: 77.6170 },
  "mg road": { lat: 12.9755, lon: 77.6050 },
  "cubbon park": { lat: 12.9760, lon: 77.5980 },
  "vidhana soudha": { lat: 12.9798, lon: 77.5919 },
  "sir m. visvesvaraya station, central college": { lat: 12.9791, lon: 77.5900 },
  "chickpete": { lat: 12.9695, lon: 77.5730 },
  "kr market": { lat: 12.9647, lon: 77.5730 },
  "national college": { lat: 12.9575, lon: 77.5735 },
  "lalbagh": { lat: 12.9500, lon: 77.5840 },
  "south end circle": { lat: 12.9450, lon: 77.5850 },
  "jayanagar": { lat: 12.9290, lon: 77.5830 },
  "rashtreeya vidyalaya road": { lat: 12.9170, lon: 77.5730 },
  "banashankari": { lat: 12.9150, lon: 77.5730 },
  "jayaprakash nagar": { lat: 12.9070, lon: 77.5730 },
  "yelachenahalli": { lat: 12.8990, lon: 77.5730 },
  "konanakunte cross": { lat: 12.8910, lon: 77.5730 },
  "doddakallasandra": { lat: 12.8850, lon: 77.5730 },
  "vajrahalli": { lat: 12.8790, lon: 77.5730 },
  "thalasandra": { lat: 12.8720, lon: 77.5730 },
  "kengeri": { lat: 12.9140, lon: 77.4840 },
  "kengeri bus terminal": { lat: 12.9080, lon: 77.4800 },

  // Green Line
  "nagasandra": { lat: 13.0480, lon: 77.4990 },
  "dasarahalli": { lat: 13.0410, lon: 77.5070 },
  "jalahalli": { lat: 13.0380, lon: 77.5180 },
  "peenya industry": { lat: 13.0330, lon: 77.5240 },
  "peenya": { lat: 13.0280, lon: 77.5260 },
  "goraguntepalya": { lat: 13.0280, lon: 77.5400 },
  "yeshwanthpur": { lat: 13.0230, lon: 77.5500 },
  "sandal soap factory": { lat: 13.0080, lon: 77.5580 },
  "mahalakshmi": { lat: 13.0020, lon: 77.5660 },
  "rajajinagar": { lat: 12.9970, lon: 77.5550 },
  "kuvempu road": { lat: 12.9950, lon: 77.5500 },
  "srirampura": { lat: 12.9900, lon: 77.5700 },
  "sampige road": { lat: 12.9850, lon: 77.5700 },
  "kempegowda station, majestic": { lat: 12.9763, lon: 77.5712 },
  "chickpete": { lat: 12.9695, lon: 77.5730 },
  "kr market": { lat: 12.9647, lon: 77.5730 },
  "national college": { lat: 12.9575, lon: 77.5735 },
  "lalbagh": { lat: 12.9500, lon: 77.5840 },
  "south end circle": { lat: 12.9450, lon: 77.5850 },
  "jayanagar": { lat: 12.9290, lon: 77.5830 },
  "rashtreeya vidyalaya road": { lat: 12.9170, lon: 77.5730 },
  "banashankari": { lat: 12.9150, lon: 77.5730 },
  "jayaprakash nagar": { lat: 12.9070, lon: 77.5730 },
  "yelachenahalli": { lat: 12.8990, lon: 77.5730 },
  "konanakunte cross": { lat: 12.8910, lon: 77.5730 },
  "doddakallasandra": { lat: 12.8850, lon: 77.5730 },
  "vajrahalli": { lat: 12.8790, lon: 77.5730 },
  "thalasandra": { lat: 12.8720, lon: 77.5730 }
};

const purpleLineCoords = [
  [12.9698, 77.7499], // Whitefield
  [12.9716, 77.7547],
  [12.9756, 77.7440],
  [12.9768, 77.7355],
  [12.9790, 77.7245],
  [12.9855, 77.7147],
  [12.9889, 77.7090],
  [12.9960, 77.6960],
  [12.9986, 77.6845],
  [12.9996, 77.6690],
  [12.9918, 77.6770],
  [12.9935, 77.6580],
  [12.9908, 77.6532],
  [12.9853, 77.6446],
  [12.9784, 77.6408],
  [12.9765, 77.6256],
  [12.9735, 77.6170],
  [12.9755, 77.6050],
  [12.9760, 77.5980],
  [12.9798, 77.5919],
  [12.9791, 77.5900],
  [12.9695, 77.5730],
  [12.9647, 77.5730],
  [12.9575, 77.5735],
  [12.9500, 77.5840],
  [12.9450, 77.5850],
  [12.9290, 77.5830]
];

const greenLineCoords = [
  [13.0480, 77.4990],
  [13.0410, 77.5070],
  [13.0380, 77.5180],
  [13.0330, 77.5240],
  [13.0280, 77.5260],
  [13.0280, 77.5400],
  [13.0230, 77.5500],
  [13.0080, 77.5580],
  [13.0020, 77.5660],
  [12.9970, 77.5550],
  [12.9950, 77.5500],
  [12.9900, 77.5700],
  [12.9850, 77.5700],
  [12.9763, 77.5712], // Majestic
  [12.9695, 77.5730],
  [12.9647, 77.5730],
  [12.9575, 77.5735],
  [12.9500, 77.5840],
  [12.9450, 77.5850],
  [12.9290, 77.5830]
];



