// Current Date and Time
function updateTime() {
    const now = new Date();

    document.getElementById("datetime").innerHTML =
        now.toLocaleDateString() + ", " +
        now.toLocaleTimeString();
}

setInterval(updateTime, 1000);
updateTime();


// Student Profile Card
document.getElementById("studentForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let grade = document.getElementById("grade").value;
    let section = document.getElementById("section").value;

    document.getElementById("profile").innerHTML = `
        <p>Welcome: ${name}</p>
        <p>Age: ${age}</p>
        <p>Grade: ${grade}</p>
        <p>Section: ${section}</p>
    `;
});