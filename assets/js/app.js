// function fetchWeatherData() {
//     const xhttp = new XMLHttpRequest();
//     xhttp.onload = function () {


//         const response = JSON.parse(this.responseText);
//         console.log(response);
//     }

//     xhttp.open("GET", "http://api.weatherapi.com/v1/current.json?key=c018ac53d9bd4833b98100846251611&q=Gampaha&aqi=no", true);
//     xhttp.send();
// }

// fetchWeatherData();

function loadData(event) {
    if (event.key === "Enter") {
        const city = document.getElementById("txtSearch").value;
        fetch(`http://api.weatherapi.com/v1/current.json?key=c018ac53d9bd4833b98100846251611&q=${city}&aqi=no`).then(response => {

            return response.json();
        }).then(data => {
            loadView(data);
        });
    }
}

function loadView(response) {
let location = document.getElementById("lblLocation");
location.innerText = `${response.location.name}, ${response.location.region}, ${response.location.country}`;
let date = document.getElementById("lblDate");
const dayName = new Date(response.location.localtime.split(" ")[0]).toLocaleDateString("en-US", {
    weekday: "long"
});

date.innerText = `${dayName} ${response.location.localtime.slice(11)}`;
let temperature = document.getElementById("lblTemperature");
temperature.innerText = `${response.current.temp_c}`;
let condition = document.getElementById("lblCondition");
condition.innerText = `${response.current.condition.text}`;
let imgSide = document.getElementById("imgSide");
imgSide.src = `https:${response.current.condition.icon}`;
imgSide.style.width = "128px";
imgSide.style.height = "128px";

}