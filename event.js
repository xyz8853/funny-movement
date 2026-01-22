
let img = document.querySelector('#imgDesign');
let colDiv = document.querySelector('#colDesign');

let no=1;
setInterval(() => {
    if(no%3==0){
        img.setAttribute('src','w6.jpg');
        colDiv.style.backgroundColor="yellow";
    }else if(no%3==1){
        img.setAttribute('src', 'pn2.jpg');
        img.style.border="2px solid white"
        colDiv.style.backgroundColor="green";
    }else{
        img.setAttribute('src', 'PK2.png');
        img.style.border="2px solid white"
        colDiv.style.backgroundColor="blue";
    }
    no++;
},1000);

const audioElement = new Audio("bb.mp3");
    audioElement.play();
