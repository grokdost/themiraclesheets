function getCurrentDate() {
const date = new Date();
const year = date.getFullYear();
const month = ('0' + (date.getMonth() + 1)).slice(-2);
const day = ('0' + date.getDate()).slice(-2);
return `${year}${month}${day}`;
}

function updateJobID() {
var jobElement = document.getElementById("jobID");
var date = getCurrentDate();
jobElement.textContent = "ID: " + date;
}

// Wait for 2 minutes (24000 milliseconds) before updating the job ID
setTimeout(updateJobID, 240000);
