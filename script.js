function getCountry() {
  const input = document.getElementById("searchInput");
  return input.value.trim();
}

async function getREST() {
  let country = getCountry();
  if (!country) {
    country = "bangladesh";
  }

  const api = await fetch(
    `https://api.restcountries.com/countries/v5?q=${country}`,
    {
      headers: {
        Authorization: "Bearer rc_live_345536d0826a47af8ec459763baaa09b",
      },
    },
  );

  const json = await api.json();
  const data = json.data.objects[0];
  console.log(data);
  updateUI(data);
}

function updateUI(data) {
  const imgUrl = data.flag.url_svg;
  document.getElementById("flag").src = imgUrl;

  const title = data.names.common;
  document.getElementById("title").innerText = title;

  const nName = Object.values(data.names.native)[0].common;
  document.getElementById("nName").innerText = nName;

  const desc = data.descriptions.short;
  document.getElementById("desc").innerText = desc;

  const capital = data.capitals[0].name;
  document.getElementById("capital").innerText = capital;

  const region = data.region;
  document.getElementById("region").innerText = region;

  const subregion = data.subregion;
  document.getElementById("subregion").innerText = subregion;

  const continent = data.continents[0];
  document.getElementById("continent").innerText = continent;

  const population = data.population;
  document.getElementById("population").innerText = population;

  const area = data.area.kilometers;
  document.getElementById("area").innerText = `${area} km²`;

  const language = data.languages[0].name;
  document.getElementById("language").innerText = language;

  const currency = data.currencies[0];
  document.getElementById("currency").innerText =
    `${currency.name} (${currency.symbol})`;

  const govtType = data.government_type;
  document.getElementById("govtType").innerText = govtType;

  const timeZone = data.timezones[0];
  document.getElementById("timeZone").innerText = timeZone;

  const callingCode = data.calling_codes[0];
  document.getElementById("callingCode").innerText = `+${callingCode}`;

  const wiki = data.links.wikipedia;
  document.getElementById("wiki").href = wiki;

  const map = data.links.google_maps;
  document.getElementById("map").href = map;
}

getREST();

document.getElementById("Btn").addEventListener("click", getREST);
