const currentcity = document.getElementById("currentcity");
const timezoneinput = document.getElementById("timezone_input");
const timezonelist = document.getElementById("timezone_list");
const time = document.getElementById("time");

const timezones = Intl.supportedValuesOf("timeZone");

timezones.forEach(timezone => {
    const option = document.createElement("option");
    option.value = timezone;
    timezonelist.appendChild(option);
});

let selectedTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
currentcity.textContent = selectedTimezone;

function updateClock()
{
    const now = new Date();
    const formattedTime = now.toLocaleTimeString("en-GB", {
        timeZone: selectedTimezone
    })
    time.textContent = formattedTime;
};

timezoneinput.addEventListener("input", () => {
    const chosenZone = timezoneinput.value;
    if(timezones.includes(chosenZone))
    {
        selectedTimezone = chosenZone;
        currentcity.textContent = selectedTimezone;
        updateClock();
    }
});

updateClock();1
setInterval(updateClock, 1000);