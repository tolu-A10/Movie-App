const apikey = "11e8c7a1b0f667f65da59f526dad42af";

const main = document.getElementById("main");
const form = document.getElementById("form");
const search = document.getElementById("search");

const url = (city) =>
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apikey}`;

async function getWeatherByLocation(city) {
    showMessage("Loading...");

    try {
        const resp = await fetch(url(city));

        if (!resp.ok) {
            showMessage(
                resp.status === 404
                    ? "City not found. Check the spelling."
                    : "Couldn't get the weather. Try again later."
            );
            return;
        }

        const data = await resp.json();
        addWeatherToPage(data);
    } catch (error) {
        console.error(error);
        showMessage("Something went wrong. Check your connection.");
    }
}

function addWeatherToPage(data) {
    const temp = Math.round(data.main.temp);
    const { icon, main: condition } = data.weather[0];
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const weather = document.createElement("div");
    weather.classList.add("weather");

    weather.innerHTML = `
        <h2><img src="${iconUrl}" alt="${condition}" /> ${temp}°C <img src="${iconUrl}" alt="" /></h2>
        <p>${data.name}, ${data.sys.country}</p>
        <small>${condition}</small>
    `;

    main.replaceChildren(weather);
}

function showMessage(text) {
    const message = document.createElement("p");
    message.textContent = text;
    main.replaceChildren(message);
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const city = search.value.trim();

    if (city) {
        getWeatherByLocation(city);
    }
});