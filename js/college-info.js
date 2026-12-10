const infoButton = document.getElementById("infoToggleBtn");
const collegeInfo = document.getElementById("collegeInfo");

infoButton.addEventListener("click", function() {

    if (collegeInfo.style.display === "none") {

        collegeInfo.style.display = "block";
        infoButton.textContent = "Hide College Information";

    } else {

        collegeInfo.style.display = "none";
        infoButton.textContent = "Show College Information";

    }

});