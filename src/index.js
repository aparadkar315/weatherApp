import "./style.css";
import { getData } from "./weather.js";

let lastCity = "mumbai";

async function loadData(city) {
  showLoading();
  try {
    const data = await getData(city);
    populateCurrentWeatherCard(data);
    createHourlyCard(data);
    createDailyCard(data);
    hideLoading();
  } catch (error) {
    console.error(error);
    content.textContent = "Failed to load data.";
    hideLoading();
  }
}

async function loadDataOnSearch(event) {
  showLoading();
  try {
    const data = await getData(search.value.toLowerCase());
    if (data === undefined) {
      throw new Error("Please enter a valid city.");
    }
    lastCity = search.value.toLowerCase();
    populateCurrentWeatherCard(data);
    createHourlyCard(data);
    createDailyCard(data);
    search.value = "";
    event.preventDefault();
    hideLoading();
  } catch (error) {
    hideLoading();
    alert(error.message);
  }
}

const hourly = document.querySelector("#hourly");
const city = document.querySelector(".city");
const date = document.querySelector(".date");
const temp = document.querySelector(".temp");
const condition = document.querySelector(".condition");
const minmaxtemp = document.querySelector(".minmaxtemp");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const feel = document.querySelector(".feel");
const sunset = document.querySelector(".sunset");
const daily = document.querySelector("#daily");
const search = document.querySelector("#search");
const searchbtn = document.querySelector("#searchbtn");
const toggletemp = document.querySelector("#toggletemp");
const loader = document.querySelector("#loader");
const content = document.querySelector("#content");

loadData(lastCity);

searchbtn.addEventListener("click", loadDataOnSearch);
toggletemp.addEventListener("click", toggle);

function showLoading() {
  loader.style.display = "flex";
  content.style.display = "none";
}

function hideLoading() {
  loader.style.display = "none";
  content.style.display = "block";
}

async function createHourlyCard(data) {
  hourly.textContent = "";
  for (let i = 0; i < 24; i++) {
    console.log(data);
    const div = document.createElement("div");
    div.classList.add("hourlyCard");

    const timeDiv = document.createElement("div");
    timeDiv.classList.add("timeDiv");
    timeDiv.textContent = twelveHourFormat(data.days[0].hours[i].datetime);

    const iconImg = document.createElement("img");
    iconImg.classList.add("iconDiv");
    iconImg.id = `iconDiv${i}`;
    loadIcon(data.days[0].hours[i].icon, `iconDiv${i}`);

    const tempDiv = document.createElement("div");
    tempDiv.classList.add("tempDiv");
    const hourtemp = data.days[0].hours[i].temp;
    tempDiv.textContent = `${convertTemp(hourtemp)}`;

    div.append(timeDiv);
    div.append(iconImg);
    div.append(tempDiv);

    hourly.append(div);
  }
}

function createDailyCard(data) {
  daily.textContent = "";
  const heading = document.createElement("div");
  heading.classList.add("title");
  heading.textContent = "7-Day Forecast";
  daily.append(heading);

  for (let i = 0; i < 7; i++) {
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
    const mintemp = data.days[i].tempmin;
    const maxtemp = data.days[i].tempmax;
    span3.textContent = `${convertTemp(mintemp)} / ${convertTemp(maxtemp)}`;

    div.append(span1, span2, span3);
  }
}

async function populateCurrentWeatherCard(data) {
  city.textContent = data.address.toUpperCase();
  date.textContent = data.days[0].datetime;
  loadIcon(data.currentConditions.icon, "currentCondition");
  const curtemp = data.currentConditions.temp;
  temp.textContent = `${convertTemp(curtemp)}`;
  condition.textContent = data.currentConditions.conditions;

  const mintemp = data.days[0].tempmin;
  const maxtemp = data.days[0].tempmax;
  minmaxtemp.textContent = `L: ${convertTemp(mintemp)}  |  H: ${convertTemp(maxtemp)}`;

  humidity.textContent = `Humidity | ${data.currentConditions.humidity}%`;
  wind.textContent = `Wind | ${data.currentConditions.windspeed}km/hr`;
  const feeltemp = data.currentConditions.feelslike;
  feel.textContent = `Feels Like | ${convertTemp(feeltemp)}`;
  sunset.textContent = `Sunset | ${data.currentConditions.sunset}`;
}

function returnDayFromDate(date) {
  const dateString = date;
  const specificDate = new Date(dateString);
  const dayName = specificDate.toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "UTC",
  });
  return dayName;
}

function twelveHourFormat(time) {
  const time24h = time;
  const dummyDate = "1970-01-01T" + time24h;
  const dateObj = new Date(dummyDate);

  const time12h = dateObj.toLocaleString("en-US", {
    hour: `numeric`,
    minute: "numeric",
    hour12: true,
  });

  return time12h;
}

async function loadIcon(iconName, elementId) {
  try {
    // Dynamically import the SVG file as a raw string
    // The path should be relative to the current file
    const module = await import(
      `./icons/${iconName}.svg` /* Add the necessary bundler-specific hints if required, like 'bundle-text:' for Parcel */
    );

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

function toggle() {
  loadData(lastCity);

  if (toggletemp.textContent === "Switch To Celcius") {
    toggletemp.textContent = "Switch To Fahrenheit";
  } else {
    toggletemp.textContent = "Switch To Celcius";
  }
}

function convertTemp(temp) {
  if (toggletemp.textContent === "Switch To Fahrenheit") {
    temp = ((temp - 32) * (5 / 9)).toFixed(1);
    return `${temp}°C`;
  } else {
    return `${temp}°F`;
  }
}
