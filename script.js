
function openVideo(videoURL) {
    document.getElementById("videoModal").style.display = "flex";
    document.getElementById("videoFrame").src = videoURL + "?autoplay=1";
}

function closeVideo() {
    document.getElementById("videoModal").style.display = "none"; 
    document.getElementById("videoFrame").src = "";
}


//For BCA notes
function opensem(event, semId) {
    event.preventDefault();

    // Hide all content
    let contents = document.querySelectorAll(".tab-content");
    contents.forEach(content => content.classList.remove("active"));

    // Remove active from all tabs
    let tabs = document.querySelectorAll(".tab-link");
    tabs.forEach(tab => tab.classList.remove("active"));

    // Show selected content
    document.getElementById(semId).classList.add("active");

    // Highlight active tab
    event.target.classList.add("active");
}


//For bcom notes
function openSem(event, semId) {
    event.preventDefault();

    // Hide all content
    let contents = document.querySelectorAll(".tab-content1");
    contents.forEach(content => content.classList.remove("active"));

    // Remove active from all tabs
    let tabs = document.querySelectorAll(".tab-link1");
    tabs.forEach(tab => tab.classList.remove("active"));

    // Show selected content
    document.getElementById(semId).classList.add("active");

    // Highlight active tab
    event.target.classList.add("active");
}

//For BBA notes
function OpenSem(event, semId) {
    event.preventDefault();

    // Hide all content
    let contents = document.querySelectorAll(".tab-content2");
    contents.forEach(content => content.classList.remove("active"));

    // Remove active from all tabs
    let tabs = document.querySelectorAll(".tab-link2");
    tabs.forEach(tab => tab.classList.remove("active"));

    // Show selected content
    document.getElementById(semId).classList.add("active");

    // Highlight active tab
    event.target.classList.add("active");
}

