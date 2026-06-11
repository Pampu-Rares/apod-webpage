const picOfTheDay = document.getElementById("picture-of-the-day");
const infoDiv = document.getElementById("info");
const infoParagraph = document.getElementById("info-paragraph");
const videoLink = document.querySelector("#info > a");
const dateParagrah = document.getElementById("date");
const seeMoreBtn = document.getElementById("see-more-btn");
const leftControl = document.getElementById("left");
const rightControl = document.getElementById("right");
const savePicBtn = document.getElementById("save-pic");
const DEMO_KEY = '8VgMEz2YrGuK5hJr0XUIRLaNbDLRFbZVVH0HOnsZ' || 'DEMO_KEY'; // add API key

let apodPictures = [];
let savedPictures = JSON.parse(localStorage.getItem('savedPictures')) || [];
let requestedPic = {};

async function getImages(date) {   
    try {
        todayApod = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${DEMO_KEY}&date=${date}`);
        todayApod = await todayApod.json();
        //console.log(todayApod);
        return todayApod;
    }   catch(err) {
        infoParagraph.innerText = 'Error: ' + todayApod;
    }
}

async function updatePhoto(date) {
    if(savePicBtn.classList.contains("clicked")) savePicBtn.classList.remove("clicked");
    videoLink.style.visibility = 'hidden';
    info.style.visibility = 'visible';
    info.style.opacity = 1;
    infoParagraph.innerText = 'Loading...';
    picOfTheDay.style.filter = 'blur(10px)';
    requestedPic = savedPictures.find(pic => pic.date === date);
    if(requestedPic) savePicBtn.classList.add("clicked");
    else requestedPic = apodPictures.find(pic => pic.date === date);
    if(!requestedPic) {
        requestedPic = await getImages(date);
        if(!requestedPic) {

            return ; 
        } // as avea nevoie de niste logica pt ce se intampla cand nu am poza
        apodPictures.push(requestedPic);
    }
    if(requestedPic.media_type === 'video') {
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
            picOfTheDay.alt = requestedPic.explanation;
            info.style.opacity = '0';
            info.style.visibility = 'hidden';
        };
        preloadImg.src = requestedPic.url;
    }
}

async function seeFullImage(index) {
    if(index > 0) requestedPic = savedPictures[index];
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

const dateOfToday = new Date();
let date = new Date(dateOfToday);
dateParagrah.innerText = date.toISOString().split('T')[0];

leftControl.addEventListener("click", async () => {
    date.setDate(date.getDate() - 1);
    dateParagrah.innerText = date.toISOString().split('T')[0];
    updatePhoto(dateParagrah.innerText);
});

rightControl.addEventListener("click", async () => {
    date.setDate(date.getDate() + 1);
    if(date <= dateOfToday) {
        dateParagrah.innerText = date.toISOString().split('T')[0];
        updatePhoto(dateParagrah.innerText);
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

// add save photo button for localStorage

/*
seeMoreBtn.addEventListener("click", () => {

});
*/