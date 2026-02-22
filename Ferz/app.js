let ferz='<i onclick="activeStone(0,0)" style="font-size:70px; text-align:center; color:black" class="fa-solid fa-chess-queen"></i>'
let x1=1
let y1=1
let place1=document.getElementById('k' + x1+y1)
place1.innerHTML=`<i onclick="activeStone(${x1}, ${y1})" style="font-size:70px; text-align:center; color:black" class="fa-solid fa-chess-queen"></i>`
statusFerz = 0

function activeStone(x1, y1){
    document.getElementById('k' + x1+y1).style.backgroundColor="yellow"
    statusFerz =1
}
function moveStone(x2, y2){
    console.log(x2,y2);
    console.log(statusFerz);
    if(statusFerz){
        if((x1==x2 && y1!=y2) || (x1!=x2 && y1==y2) || (Math.abs(x1-x2)==Math.abs(y1-y2))){
            let target=document.getElementById("k" +x2+y2)
            target.innerHTML= `<i onclick="activeStone(${x2}, ${y2})" style="font-size:70px; text-align:center; color:black" class="fa-solid fa-chess-queen"></i>`
            let place1=document.getElementById('k' + x1+y1)
            place1.innerHTML=""
            if((x1%2==1 && y1%2==1) || (x1%2==0 && y1%2==0)){
                // place1.style.backgroundColor="white"
            }else{
            //    place1.style.backgroundColor="white"
            }
            x1 = x2;
            y1 = y2;
        }
    }
    
    
}







// function moveStone(x2, y2) {
//     if (statusFerz) {

//         if (
//             x1 == x2 || 
//             y1 == y2 ||
//             Math.abs(x1 - x2) == Math.abs(y1 - y2)
//         ) {
//             let place2 = document.getElementById('k' + x2 + y2);
//             place2.innerHTML = `<i onclick="activeFerz(${x2}, ${y2})" 
//             style="font-size:70px; text-align:center; color:red" 
//             class="fa-solid fa-chess-queen"></i>`;

//             let oldPlace = document.getElementById('k' + x1 + y1);
//             oldPlace.innerHTML = "";

//             if (
//                 (x1 % 2 == 1 && y1 % 2 == 1) ||
//                 (x1 % 2 == 0 && y1 % 2 == 0)
//             ) {
//                 oldPlace.style.backgroundColor = "blue";
//             } else {
//                 oldPlace.style.backgroundColor = "blueviolet";
//             }
//         } else {
//             alert("Ferz u yoqqa yurmaydi");
//         }
//     }

//     x1 = x2;
//     y1 = y2;
// }