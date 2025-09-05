const checkweather = async(name) => {
    const apiid = "d68f0d55a8484273c938b513bc76cc54";
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${apiid}`;
    
    try {
        const res = await fetch(apiurl);
        const data = await res.json();
        
        if(res.ok) {
            console.log(data);
            document.querySelector("#country").innerHTML = data.name;
            document.querySelector("#temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.querySelector("#des").innerHTML = data.weather[0].description;
            document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
            document.querySelector("#wind").innerHTML = data.wind.speed + " km/hr";
            document.querySelector("#err").style.display = "none";
        } else {
            document.querySelector("#err").style.display = "block";
        }
    } catch(error) {
        console.error("Error fetching weather data:", error);
        document.querySelector("#err").style.display = "block";
    }
}
document.querySelector("#city").addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        getWeather();
    }
});


document.querySelector(".inp-button").addEventListener("click", () => {
    const location = document.querySelector("#city").value;
    if(location) {
        checkweather(location);
    }
});

// Add Enter key functionality
document.querySelector("#city").addEventListener("keypress", (e) => {
    if(e.key === "Enter") {
        const location = document.querySelector("#city").value;
        if(location) {
            checkweather(location);
        }
    }
});
