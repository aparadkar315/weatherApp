import "./style.css";
import { result } from "./weather.js";
import { getData } from "./weather.js";


console.log(result);
console.log(getData("mumbai"));

async function loadData() {
    const data = await getData("mumbai");
    populateCurrentWeatherCard(data);
    createHourlyCard(data);
    createDailyCard(data);
}

const hourly = document.querySelector("#hourly");
const city = document.querySelector(".city");
const date = document.querySelector(".date");
//const mainIcon = document.querySelector(".mainIcon");
const temp = document.querySelector(".temp");
const condition = document.querySelector(".condition");
const minmaxtemp = document.querySelector(".minmaxtemp");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const feel = document.querySelector(".feel");
const sunset = document.querySelector(".sunset");
//const hero = document.querySelector(".hero");
//const currentConditionIcon = document.querySelector("#currentCondition");
const daily = document.querySelector("#daily");


loadData();


async function createHourlyCard(data) {
    for(let i = 0; i < 24; i++){
        console.log(data);
        const div = document.createElement("div");
        div.classList.add("hourlyCard");

        const timeDiv = document.createElement("div");
        timeDiv.classList.add("timeDiv");
        timeDiv.textContent = data.days[0].hours[i].datetime;

        const iconImg = document.createElement("img");
        iconImg.classList.add("iconDiv");
        iconImg.id = `iconDiv${i}`;
        loadIcon(data.days[0].hours[i].icon, `iconDiv${i}`);
        //iconImg.src = url;
       
        
        const tempDiv = document.createElement("div");
        tempDiv.classList.add("tempDiv");
        tempDiv.textContent = `${data.days[0].hours[i].temp}°`;

        div.append(timeDiv);
        div.append(iconImg);
        div.append(tempDiv);

        hourly.append(div);

    }
}

function createDailyCard(data) {
    for(let i = 0; i < 7; i++) {
        const div = document.createElement("div");
        div.classList.add("dailyCard");
        daily.append(div);

        const span1 = document.createElement("span");
        span1.classList.add("span1");
        span1.textContent = returnDayFromDate(data.days[i].datetime);

        const span2 = document.createElement("span");
        span2.classList.add("span2");
        const icon = document.createElement("img");
        icon.id = `dailyIcon${i}`;
        loadIcon(data.days[i].icon, `dailyIcon${i}`);
        span2.appendChild(icon);

        const span3 = document.createElement("span");
        span3.classList.add("span3");
        span3.textContent = `${data.days[0].tempmin}° / ${data.days[0].tempmax}°`;

        div.append(span1,span2,span3);
    }
}


async function populateCurrentWeatherCard(data) {
    city.textContent = data.address.toUpperCase();
    date.textContent = data.days[0].datetime;
    loadIcon(data.currentConditions.icon, "currentCondition");
    temp.textContent = `${data.currentConditions.temp}°`;
    condition.textContent = data.currentConditions.conditions;
    minmaxtemp.textContent = `L: ${data.days[0].tempmin}°  |  H: ${data.days[0].tempmax}°`;

    humidity.textContent = `Humidity | ${data.currentConditions.humidity}%`;
    wind.textContent = `Wind | ${data.currentConditions.windspeed}km/hr`;
    feel.textContent = `Feels Like | ${data.currentConditions.feelslike}°`;
    sunset.textContent = `Sunset | ${data.currentConditions.sunset}`;
}


function returnDayFromDate(date) {
    const dateString = date;
    const specificDate = new Date(dateString); 
    const dayName = specificDate.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
    return dayName;
}


async function loadIcon(iconName, elementId) {
  try {
    // Dynamically import the SVG file as a raw string
    // The path should be relative to the current file
    const module = await import(`./icons/${iconName}.svg` /* Add the necessary bundler-specific hints if required, like 'bundle-text:' for Parcel */);
    
    // The SVG content is in the module's default export
    const svgString = module.default; 

    // Insert the SVG string into the specified element
    const iconContainer = document.getElementById(elementId);
    if (iconContainer) {
      iconContainer.src = svgString;
    }
  } catch (error) {
    console.error(`Failed to load icon: ${iconName}`, error);
  }
}