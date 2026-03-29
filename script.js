// ==================== GIF FILE ====================
const gifURL = 'gif1.gif';
// ==================================================

// ==================== YOUTUBE VIDEO ID ====================
// YouTube Video ID from the URL
const youtubeVideoID = '5DKRmrpz6P8';
// =========================================================

// ==================== VIDEO CAPTION ====================
// Set your video caption here
function setVideoCaption(caption) {
    const videoCaptionEl = document.getElementById('videoCaption');
    if (videoCaptionEl) {
        videoCaptionEl.textContent = caption;
    }
}
// ======================================================

function goToPage(pageNumber) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show the selected page
    const targetPage = document.getElementById(`page${pageNumber}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// Function to set the letter content
function setLetter(letterText) {
    const letterContent = document.getElementById('letterContent');
    letterContent.innerText = letterText;
}

// Function to set the GIF URL
function setGif(gifUrl) {
    const gifImage = document.getElementById('gifImage');
    gifImage.src = gifUrl;
}

// Automatically load the GIF and video when page loads
window.addEventListener('load', function() {
    if (gifURL) {
        setGif(gifURL);
    }
    if (youtubeVideoID) {
        setVideo(youtubeVideoID);
    }
    setVideoCaption("We're Sorry Mimi");
});

// Function to set video from YouTube
function setVideo(videoID) {
    const videoContainer = document.getElementById('videoContainer');
    if (videoContainer) {
        videoContainer.innerHTML = `<iframe width="100%" height="500" src="https://www.youtube.com/embed/${videoID}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }
}
