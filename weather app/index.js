const APIKEY = "0600b07109b425804ce9fe5ec2144444";

const searchBox = document.getElementById("city");
const searchBtn = document.getElementById("btn");

const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city = "Bengaluru") {

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIKEY}`
        );

        const data = await response.json();

        console.log(data);

        if (data.cod == "404") {
            alert("City not found");
            return;
        }

        // UPDATE WEATHER DETAILS
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML =
            Math.floor(data.main.temp) + "°C";

        document.querySelector(".humidity").innerHTML =
            data.main.humidity + "%";

        document.querySelector(".wind").innerHTML =
            data.wind.speed + " Km/h";

        // CHANGE WEATHER ICON
        const weatherMain = data.weather[0].main;

        if (weatherMain == "Clouds") {
            weatherIcon.src =
                "https://cdn-icons-png.flaticon.com/512/414/414825.png";
        }

        else if (weatherMain == "Clear") {
            weatherIcon.src =
                "https://cdn-icons-png.flaticon.com/512/869/869869.png";
        }

        else if (weatherMain == "Rain") {
            weatherIcon.src =
                "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
        }

        else if (weatherMain == "Drizzle") {
            weatherIcon.src =
                "https://cdn-icons-png.flaticon.com/512/3075/3075858.png";
        }

        else if (weatherMain == "Mist") {
            weatherIcon.src =
                "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
        }

        else if (weatherMain == "Snow") {
            weatherIcon.src =
                "https://cdn-icons-png.flaticon.com/512/642/642102.png";
        }

    }

    catch (error) {
        console.log("Error:", error);
        alert("Something went wrong!");
    }
}

// SEARCH BUTTON
searchBtn.addEventListener("click", () => {

    if (searchBox.value.trim() !== "") {
        checkWeather(searchBox.value);
    }

});

// ENTER KEY SEARCH
searchBox.addEventListener("keyup", (e) => {

    if (e.key === "Enter" && searchBox.value.trim() !== "") {
        checkWeather(searchBox.value);
    }

});

// DEFAULT WEATHER
checkWeather();