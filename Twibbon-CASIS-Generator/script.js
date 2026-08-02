const upload =
document.getElementById("upload");


const photo =
document.getElementById("photo");


const empty =
document.getElementById("empty");


let scale=1;

let x=0;

let y=0;


let drag=false;

let startX;

let startY;



upload.onchange=function(){

let file=this.files[0];


if(file){

photo.src=
URL.createObjectURL(file);

empty.style.display="none";

}

};



// DRAG FOTO

photo.onmousedown=function(e){

drag=true;

startX=e.clientX-x;

startY=e.clientY-y;

};


window.onmouseup=function(){

drag=false;

};



window.onmousemove=function(e){

if(drag){

x=e.clientX-startX;

y=e.clientY-startY;

update();

}

};



// ZOOM

function zoomIn(){

scale+=0.1;

update();

}



function zoomOut(){

scale-=0.1;

if(scale<0.5)
scale=0.5;

update();

}



function resetPhoto(){

scale=1;

x=0;

y=0;

update();

}



function update(){

photo.style.transform=

`
translate(${x}px,${y}px)
scale(${scale})
`;

}



// RENDER VIDEO

async function renderVideo(){


alert(
"Render video 14 detik dimulai!"
);


// tahap berikut:
// canvas recorder
// ffmpeg mp4


}