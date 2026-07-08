const main = document.querySelector("main");
const picOfTheDay = document.getElementById("picture-of-the-day");
const infoDiv = document.getElementById("info");
const infoParagraph = document.getElementById("info-paragraph");
const loadingWheel = document.getElementById("load-icon-container");
const videoLink = document.querySelector("#info > a");
const dateInput = document.getElementById("date");
const searchBtn = document.getElementById("search-btn");
const leftControl = document.getElementById("left");
const rightControl = document.getElementById("right");
const savePicBtn = document.getElementById("save-pic");
const changeKeyBtn = document.getElementById("change-api-key");
const inputKeyDialog = document.getElementById("input-key-dialog");
const useDemoKeyBtn = document.getElementById("use-demo-key");
const keyInput = document.getElementById("api-key");
const enterKeyBtn = document.getElementById("enter-key");

let API_KEY = localStorage.getItem("apiKey") || 'DEMO_KEY';
keyInput.value = API_KEY;
let apodPictures = JSON.parse(sessionStorage.getItem("cachedApodPictures")) || [];
let savedPictures = JSON.parse(localStorage.getItem('savedPictures')) || [];
let requestedPic = {};

const dateOfToday = new Date();
let date = new Date(dateOfToday);
dateInput.value = date.toISOString().split('T')[0];

changeKeyBtn.addEventListener("click", () => {
    main.style.filter = "blur(15px)";
    inputKeyDialog.show();
});

enterKeyBtn.addEventListener("click", () => {
    localStorage.setItem("apiKey", keyInput.value);
    API_KEY = keyInput.value;
    main.style.filter = "blur(0)";
    inputKeyDialog.close();
    updatePhoto(dateInput.value);
});

useDemoKeyBtn.addEventListener("click", () => {
    main.style.filter = "blur(0)";
    inputKeyDialog.close();
    updatePhoto(dateInput.value);
});

if(!localStorage.getItem("apiKey")) {
    main.style.filter = "blur(15px)";
    inputKeyDialog.show();
} else updatePhoto(dateInput.value);

async function getImages(date) {   
    try {
        todayApod = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${date}`);
        todayApod = await todayApod.json();
        return todayApod;
    }   catch(err) {
        infoParagraph.innerText = 'Error: Service Unavailable';
        loadingWheel.style.display = 'none';
    }
}

async function updatePhoto(date) {
    if(savePicBtn.classList.contains("clicked")) savePicBtn.classList.remove("clicked");
    videoLink.style.visibility = 'hidden';
    loadingWheel.style.display = 'block';
    infoDiv.style.visibility = 'visible';
    infoDiv.style.opacity = 1;
    infoParagraph.innerText = 'Loading...';
    picOfTheDay.style.filter = 'blur(10px)';
    requestedPic = savedPictures.find(pic => pic.date === date);
    if(requestedPic) savePicBtn.classList.add("clicked");
    else requestedPic = apodPictures.find(pic => pic.date === date);
    if(!requestedPic) {
        requestedPic = await getImages(date);
        if(!requestedPic) return ; // could use some logic for when I do not have a picture
        apodPictures.push(requestedPic);
        sessionStorage.setItem("cachedApodPictures", JSON.stringify(apodPictures))
    }
    if(requestedPic.media_type === 'video') {
        loadingWheel.style.display = 'none';
        picOfTheDay.style.cursor = 'default';
        picOfTheDay.src = './media/transparent_img.png';
        infoParagraph.innerHTML = 'NASA has provided a video on this date:';
        videoLink.href = requestedPic.url;
        videoLink.style.visibility = 'visible';
    }
    else {
        const preloadImg = new Image();
        preloadImg.onload = () => {
            picOfTheDay.style.cursor = 'pointer';
            picOfTheDay.src = requestedPic.url;
            picOfTheDay.style.filter = 'blur(0)';
            picOfTheDay.alt = requestedPic.title;
            infoDiv.style.opacity = '0';
            setTimeout(() => {
                infoDiv.style.visibility = 'hidden';
            }, 301);
        };
        preloadImg.src = requestedPic.url;
    }
}

async function seeFullImage(index) {
    if(index >= 0) requestedPic = savedPictures[index];
    fullImage.src = requestedPic.url;
    const loadImage = new Image();
    loadImage.onload = () => {
        fullImage.src = requestedPic.hdurl;
    };
    loadImage.src = requestedPic.hdurl;
    imageTitle.innerText = requestedPic.title;
    imageExplanation.innerText = requestedPic.explanation;
    fullScreenDialog.show();
}

leftControl.addEventListener("click", async () => {
    date.setDate(date.getDate() - 1);
    dateInput.value = date.toISOString().split('T')[0];
    updatePhoto(dateInput.value);
});

rightControl.addEventListener("click", async () => {
    date.setDate(date.getDate() + 1);
    if(date <= dateOfToday) {
        dateInput.value = date.toISOString().split('T')[0];
        updatePhoto(dateInput.value);
    } else date = new Date(dateOfToday);
});

const fullScreenDialog = document.getElementById("full-screen");
const imageTitle = document.getElementById("img-title");
const fullImage = document.getElementById("hd-image");
const imageExplanation = document.getElementById("explanation");
const closeDialog = document.getElementById("close-full-screen");


picOfTheDay.addEventListener("click", () => {
    if(picOfTheDay.src && !picOfTheDay.src.includes('/media/transparent_img.png')) seeFullImage(-1);
});

savePicBtn.addEventListener("click", () => {
    savePicBtn.classList.toggle("clicked");
    if(savePicBtn.classList.contains('clicked'))
        savedPictures.push(requestedPic);
    else savedPictures.splice(savedPictures.indexOf(requestedPic), 1);
    localStorage.setItem("savedPictures", JSON.stringify(savedPictures));
});

closeDialog.addEventListener("click", () => {
    fullScreenDialog.close();
});


const seeSavedBtn = document.getElementById("see-saved");
const savedImgsContainer = document.getElementById("saved-imgs-container"); 
const savedImgsDiv = document.getElementById("saved-imgs");
const closesavedImgsContainer = document.getElementById("close-saved-imgs");

seeSavedBtn.addEventListener("click", () => {
    savedImgsDiv.innerHTML = '';
    savedPictures.forEach((pic, i) => {
        savedImgsDiv.innerHTML += `
            <div class="img-container" onclick="seeFullImage(${i})"> 
                <img src="${pic.url}" alt="${pic.title}">
            </div>
        `;
    });
    savedImgsContainer.classList.add('on-screen');
    savedImgsContainer.classList.remove('off-screen');
});

closesavedImgsContainer.addEventListener("click", () => {
    savedImgsContainer.classList.remove('on-screen');
    savedImgsContainer.classList.add('off-screen');
});

// !Number.isNan(Date.parse(input.value))

searchBtn.addEventListener("click", () => {
    const newDate = new Date(dateInput.value);
    if( String(newDate) !== 'Invalid Date' && newDate <= dateOfToday) {
        date = new Date(dateInput.value);
        updatePhoto(dateInput.value);
    } else dateInput.value = date.toISOString().split('T')[0];
});