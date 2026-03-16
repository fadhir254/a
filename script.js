const upload = document.getElementById("uploadPhoto");
const dp = document.getElementById("dp");

// Load saved photo on page load
window.addEventListener("load", function() {
    const savedPhoto = localStorage.getItem("profilePhoto");
    if (savedPhoto) {
        dp.src = savedPhoto;
    }
});

// Save photo when uploaded
upload.addEventListener("change", function() {

    const file = upload.files[0];

    const reader = new FileReader();

    reader.onload = function(e) {
        const photoData = e.target.result;
        dp.src = photoData;
        // Save to localStorage
        localStorage.setItem("profilePhoto", photoData);
    }

    reader.readAsDataURL(file);

});