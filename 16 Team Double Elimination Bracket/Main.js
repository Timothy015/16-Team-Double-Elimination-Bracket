let url = 'https://docs.google.com/spreadsheets/d/1V1Ij6gxodHO_w_atcTQYpM6SN3I6Q1Cxq1tBkWOjMa0/gviz/tq?';
const query = encodeURIComponent('Select A');
url = `${url}&tq${query}`;

fetch(url)
.then(res => res.text())
.then(rep =>{

const data = JSON.parse(rep.substr(47).slice(0,-2));
console.log(data);

    const row01 = document.createElement('tr');
    Player01.append(row01);
    const row02 = document.createElement('tr');
    Player02.append(row02);
    const row03 = document.createElement('tr');
    Player03.append(row03);
    const row04 = document.createElement('tr');
    Player04.append(row04);
    const row05 = document.createElement('tr');
    Player05.append(row05);
    const row06 = document.createElement('tr');
    Player06.append(row06);
    const row07 = document.createElement('tr');
    Player07.append(row07);
    const row08 = document.createElement('tr');
    Player08.append(row08);
    const row09 = document.createElement('tr');
    Player09.append(row09);
    const row10 = document.createElement('tr');
    Player10.append(row10);
    const row11 = document.createElement('tr');
    Player11.append(row11);
    const row12 = document.createElement('tr');
    Player12.append(row12);
    const row13 = document.createElement('tr');
    Player13.append(row13);
    const row14 = document.createElement('tr');
    Player14.append(row14);
    const row15 = document.createElement('tr');
    Player15.append(row15);
    const row16 = document.createElement('tr');
    Player16.append(row16);

data.table.cols.forEach((heading)=>{
    const cell = document.createElement('option');
cell.textContent = heading.label;

    row01.append(cell);
    row02.append(cell);
    row03.append(cell);
    row04.append(cell);
    row05.append(cell);
    row06.append(cell);
    row07.append(cell);
    row08.append(cell);
    row09.append(cell);
    row10.append(cell);
    row11.append(cell);
    row12.append(cell);
    row13.append(cell);
    row14.append(cell);
    row15.append(cell);
    row16.append(cell);
})

data.table.rows.forEach((main)=>{
    
    const container1 = document.createElement('option');
    Player01.append(container1);

    const container2 = document.createElement('option');
    Player02.append(container2);

    const container3 = document.createElement('option');
    Player03.append(container3);

    const container4 = document.createElement('option');
    Player04.append(container4);

    const container5 = document.createElement('option');
    Player05.append(container5);

    const container6 = document.createElement('option');
    Player06.append(container6);

    const container7 = document.createElement('option');
    Player07.append(container7);

    const container8 = document.createElement('option');
    Player08.append(container8);

    const container9 = document.createElement('option');
    Player09.append(container9);

    const container10 = document.createElement('option');
    Player10.append(container10);

    const container11 = document.createElement('option');
    Player11.append(container11);

    const container12 = document.createElement('option');
    Player12.append(container12);

    const container13 = document.createElement('option');
    Player13.append(container13);

    const container14 = document.createElement('option');
    Player14.append(container14);

    const container15 = document.createElement('option');
    Player15.append(container15);

    const container16 = document.createElement('option');
    Player16.append(container16);

main.c.forEach((element)=>{

    const cell1 = document.createElement('option');
    cell1.textContent = element.v;
    
    const cell2 =document.createElement('option');
    cell2.textContent = element.v;
    
    const cell3 = document.createElement('option');
    cell3.textContent = element.v;
    
    const cell4 = document.createElement('option');
    cell4.textContent = element.v;

    const cell5 = document.createElement('option');
    cell5.textContent = element.v;

    const cell6 = document.createElement('option');
    cell6.textContent = element.v;

    const cell7 = document.createElement('option');
    cell7.textContent = element.v;

    const cell8 = document.createElement('option');
    cell8.textContent = element.v;

    const cell9 = document.createElement('option');
    cell9.textContent = element.v;

    const cell10 = document.createElement('option');
    cell10.textContent = element.v;

    const cell11 = document.createElement('option');
    cell11.textContent = element.v;

    const cell12 = document.createElement('option');
    cell12.textContent = element.v;

    const cell13 = document.createElement('option');
    cell13.textContent = element.v;

    const cell14 = document.createElement('option');
    cell14.textContent = element.v;

    const cell15 = document.createElement('option');
    cell15.textContent = element.v;

    const cell16 = document.createElement('option');
    cell16.textContent = element.v;

    container1.append(cell1);
    container2.append(cell2);
    container3.append(cell3);
    container4.append(cell4);
    container5.append(cell5);
    container6.append(cell6);
    container7.append(cell7);
    container8.append(cell8);
    container9.append(cell9);
    container10.append(cell10);
    container11.append(cell11);
    container12.append(cell12);
    container13.append(cell13);
    container14.append(cell14);
    container15.append(cell15);
    container16.append(cell16);

})
})
})

/*Moving Players*/
const Result00 = document.getElementById('Result0');
/*Game 1*/
{
    const Res01 = document.getElementById('Result1');
    const Res02 = document.getElementById('Result2');

    const Name01 = document.getElementById('Player01');
    const Name02 = document.getElementById('Player02');


    Res01.addEventListener("change", () => {
        let Result01 = parseInt(Res01.value);
    
        if(Result01 === 0) {
            showPopup('default'); // Default popup
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player25").innerHTML = Name01.value;
            showPopup('win'); // Win popup
        
        }else{
            document.getElementById('Player17').innerHTML = Name01.value;
            showPopup('lose'); // Lose popup
        }
    });
    
    Res02.addEventListener("change", () => {
        let Result02 = parseInt(Res02.value);
    
        if(Result02 === 0){
            showPopup('default'); // Default popup
       
        }else if(Result02 === parseInt(Result00.value)){
            document.getElementById("Player25").innerHTML = Name02.value;
            showPopup('win'); // Win popup
       
        }else{
            document.getElementById('Player17').innerHTML = Name02.value;
            showPopup('lose'); // Lose popup
        }
    });
    
    
}
/*Game 2*/
{
    const Res01 = document.getElementById('Result3');
    const Res02 = document.getElementById('Result4');

    const Name01 = document.getElementById('Player03');
    const Name02 = document.getElementById('Player04');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default')

        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player27").innerHTML = Name01.value;
            showPopup('win');
        
        }else{
            document.getElementById('Player19').innerHTML = Name01.value;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default')
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player27").innerHTML = Name02.value;
            showPopup('win');
        
        }else{
            document.getElementById("Player19").innerHTML = Name02.value;
            showPopup('lose');
        }
    });
    
}
/*Game 3*/
{
    const Res01 = document.getElementById('Result5');
    const Res02 = document.getElementById('Result6');

    const Name01 = document.getElementById('Player05');
    const Name02 = document.getElementById('Player06');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');

        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player29").innerHTML = Name01.value;
            showPopup('win');
        
        }else{
            document.getElementById('Player21').innerHTML = Name01.value;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player29").innerHTML = Name02.value;
            showPopup('win');
        
        }else{
            document.getElementById("Player21").innerHTML = Name02.value;
            showPopup('lose');
        }
    });
    
}
/*Game 4*/
{
    const Res01 = document.getElementById('Result7');
    const Res02 = document.getElementById('Result8');

    const Name01 = document.getElementById('Player07');
    const Name02 = document.getElementById('Player08');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player31").innerHTML = Name01.value;
            showPopup('win');
        
        }else{
            document.getElementById("Player23").innerHTML = Name01.value;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player31").innerHTML = Name02.value;
            showPopup('win');
        
        }else{
            document.getElementById("Player23").innerHTML = Name02.value;
            showPopup('lose');        }
    });
    
}
/*Game 5*/
{
    const Res01 = document.getElementById('Result9');
    const Res02 = document.getElementById('Result10');

    const Name01 = document.getElementById('Player09');
    const Name02 = document.getElementById('Player10');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player26").innerHTML = Name01.value;
            showPopup('win');
        
        }else{
            document.getElementById('Player18').innerHTML = Name01.value;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player26").innerHTML = Name02.value;
            showPopup('win');
        
        }else{
            document.getElementById("Player18").innerHTML = Name02.value;
            showPopup('lose');
        }
    });
    
}
/*Game 6*/
{
    const Res01 = document.getElementById('Result11');
    const Res02 = document.getElementById('Result12');

    const Name01 = document.getElementById('Player11');
    const Name02 = document.getElementById('Player12');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player28").innerHTML = Name01.value;
            showPopup('win');
        
        }else{
            document.getElementById("Player20").innerHTML = Name01.value;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player28").innerHTML = Name02.value;
            showPopup('win');
        
        }else{
            document.getElementById("Player20").innerHTML = Name02.value;
            showPopup('lose');
        }
    });
    
}
/*Game 7*/
{
    const Res01 = document.getElementById('Result13');
    const Res02 = document.getElementById('Result14');

    const Name01 = document.getElementById('Player13');
    const Name02 = document.getElementById('Player14');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player30").innerHTML = Name01.value;
            showPopup('win');
        
        }else{
            document.getElementById("Player22").innerHTML = Name01.value;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player30").innerHTML = Name02.value;
            showPopup('win');
        
        }else{
            document.getElementById("Player22").innerHTML = Name02.value;
            showPopup('lose');
        }
    });
    
}
/*Game 8*/

{
    const Res01 = document.getElementById('Result15');
    const Res02 = document.getElementById('Result16');

    const Name01 = document.getElementById('Player15');
    const Name02 = document.getElementById('Player16');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player32").innerHTML = Name01.value;
            showPopup('win');

        }else{
            document.getElementById('Player24').innerHTML = Name01.value;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player32").innerHTML = Name02.value;
            showPopup('win');

        }else{
            document.getElementById("Player24").innerHTML = Name02.value;
            showPopup('lose');
        }
    });
    
}
/*Game 9*/
{
    const Res01 = document.getElementById('Result17');
    const Res02 = document.getElementById('Result18');

    const Name01 = document.getElementById('Player17');
    const Name02 = document.getElementById('Player18');

    const Result00 = document.getElementById('Result0'); // Default value reference

    // Event listener for Player 1
    Res01.addEventListener("change", () => {
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0) {
            showPopup('default'); // Default GIF for 0
        
        }else if(Result01 === parseInt(Result00.value)) {
            // Move winner to the next bracket
            document.getElementById("Player33").innerHTML = Name01.innerHTML;
            showPopup('win'); // Win GIF
        
        }else{
            // Show knockout GIF but do not move the loser
            showPopup('knockout'); // Knockout GIF
        }
    });

    // Event listener for Player 2
    Res02.addEventListener("change", () => {
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default'); // Default GIF for 0
        
        }else if(Result02 === parseInt(Result00.value)){
            // Move winner to the next bracket
            document.getElementById("Player33").innerHTML = Name02.innerHTML;
            showPopup('win'); // Win GIF
        
        }else{
            // Show knockout GIF but do not move the loser
            showPopup('knockout'); // Knockout GIF
        }
    });
}

/*Game 10*/
{
    const Res01 = document.getElementById('Result19');
    const Res02 = document.getElementById('Result20');

    const Name01 = document.getElementById('Player19');
    const Name02 = document.getElementById('Player20');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player35").innerHTML = Name01.innerHTML;
            showPopup('win');
        
        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player35").innerHTML = Name02.innerHTML;
            showPopup('win');
        
        }else{
            showPopup('knockout');
        }
    });
    
}
/*Game 11*/
{
    const Res01 = document.getElementById('Result21');
    const Res02 = document.getElementById('Result22');

    const Name01 = document.getElementById('Player21');
    const Name02 = document.getElementById('Player22');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player37").innerHTML = Name01.innerHTML;
                showPopup('win');
        
        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener('change', ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player37").innerHTML = Name02.innerHTML;
            showPopup('win');
        }else{
            showPopup('knockout');
        }
    });
    
}
/*Game 12*/
{
    const Res01 = document.getElementById('Result23');
    const Res02 = document.getElementById('Result24');

    const Name01 = document.getElementById('Player23');
    const Name02 = document.getElementById('Player24');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player39").innerHTML = Name01.innerHTML;
            showPopup('win');
        
        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 === parseInt(Result00.value)){
            document.getElementById("Player39").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });
    
}
/*Game 13 Winner*/
{
    const Res01 = document.getElementById('Result25');
    const Res02 = document.getElementById('Result26');

    const Name01 = document.getElementById('Player25');
    const Name02 = document.getElementById('Player26');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player41").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            document.getElementById('Player34').innerHTML = Name01.innerHTML;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player41").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            document.getElementById("Player34").innerHTML = Name02.innerHTML;
            showPopup('lose');
        }
    });
    
}
/*Game 14*/
{
    const Res01 = document.getElementById('Result27');
    const Res02 = document.getElementById('Result28');

    const Name01 = document.getElementById('Player27');
    const Name02 = document.getElementById('Player28');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player43").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            document.getElementById('Player36').innerHTML = Name01.innerHTML;
            showPopup('lose');
        }
    })

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player43").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            document.getElementById("Player36").innerHTML = Name02.innerHTML;
            showPopup('lose');
        }
    });
    
}
/*Game 15*/
{
    const Res01 = document.getElementById('Result29');
    const Res02 = document.getElementById('Result30');

    const Name01 = document.getElementById('Player29');
    const Name02 = document.getElementById('Player30');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player42").innerHTML = Name01.innerHTML;
            showPopup('win');
        
        }else{
            document.getElementById('Player38').innerHTML = Name01.innerHTML;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player42").innerHTML = Name02.innerHTML;
        
        }else{
            document.getElementById("Player38").innerHTML = Name02.innerHTML;
            showPopup('lose');
        }
    });
    
}
/*Game 16*/
{
    const Res01 = document.getElementById('Result31');
    const Res02 = document.getElementById('Result32');

    const Name01 = document.getElementById('Player31');
    const Name02 = document.getElementById('Player32');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player44").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            document.getElementById('Player40').innerHTML = Name01.innerHTML;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 === parseInt(Result00.value)){
            document.getElementById("Player44").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            document.getElementById("Player40").innerHTML = Name02.innerHTML;
            showPopup('lose');
        }
    });
    
}
/*Game 17*/
{
    const Res01 = document.getElementById('Result33');
    const Res02 = document.getElementById('Result34');

    const Name01 = document.getElementById('Player33');
    const Name02 = document.getElementById('Player34');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');

        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player45").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            document.getElementById('').innerHTML = '';
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player45").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            document.getElementById("").innerHTML = '';
            showPopup('lose');
        }
    });
    
}
/*Game 18*/
{
    const Res01 = document.getElementById('Result35');
    const Res02 = document.getElementById('Result36');

    const Name01 = document.getElementById('Player35');
    const Name02 = document.getElementById('Player36');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player47").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player47").innerHTML = Name02.innerHTML;
        
        }else{
            showPopup('knockout');
            }
    });
    
}
/*Game 19*/
{
    const Res01 = document.getElementById('Result37');
    const Res02 = document.getElementById('Result38');

    const Name01 = document.getElementById('Player37');
    const Name02 = document.getElementById('Player38');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player46").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player46").innerHTML = Name02.innerHTML;
            showPopup('win');
        
        }else{
            showPopup('knockout');
        }
    });
    
}
/*Game 20*/
{
    const Res01 = document.getElementById('Result39');
    const Res02 = document.getElementById('Result40');

    const Name01 = document.getElementById('Player39');
    const Name02 = document.getElementById('Player40');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player48").innerHTML = Name01.innerHTML;
            showPopup('Win');
        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player48").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });
    
}
/*Game 21*/
{
    const Res01 = document.getElementById('Result41');
    const Res02 = document.getElementById('Result42');

    const Name01 = document.getElementById('Player41');
    const Name02 = document.getElementById('Player42');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player53").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            document.getElementById('Player49').innerHTML = Name01.innerHTML;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player53").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            document.getElementById("Player49").innerHTML = Name02.innerHTML;
            showPopup('lose');
        }
    });
    
}
/*Game 22*/
{
    const Res01 = document.getElementById('Result43');
    const Res02 = document.getElementById('Result44');

    const Name01 = document.getElementById('Player43');
    const Name02 = document.getElementById('Player44');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player54").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            document.getElementById('Player51').innerHTML = Name01.innerHTML;
            showPopup('lose');    
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player54").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            document.getElementById("Player51").innerHTML = Name02.innerHTML;
            showPopup('lose');
        }
    });
    
}
/*Game 23*/
{
    const Res01 = document.getElementById('Result45');
    const Res02 = document.getElementById('Result46');

    const Name01 = document.getElementById('Player45');
    const Name02 = document.getElementById('Player46');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player50").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player50").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });
    
}
/*Game 24*/
{
    const Res01 = document.getElementById('Result47');
    const Res02 = document.getElementById('Result48');

    const Name01 = document.getElementById('Player47');
    const Name02 = document.getElementById('Player48');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player52").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');

        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player52").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });
    
}
/*Game 25*/
{
    const Res01 = document.getElementById('Result49');
    const Res02 = document.getElementById('Result50');

    const Name01 = document.getElementById('Player49');
    const Name02 = document.getElementById('Player50');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player55").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player55").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });
    
}
/*Game 26*/
{
    const Res01 = document.getElementById('Result51');
    const Res02 = document.getElementById('Result52');

    const Name01 = document.getElementById('Player51');
    const Name02 = document.getElementById('Player52');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player56").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player56").innerHTML = Name02.innerHTML;
            showPopup('win');
        }else{
            showPopup('knockout');
        }
    });
    
}
/*Game 27*/
{
    const Res01 = document.getElementById('Result53');
    const Res02 = document.getElementById('Result54');

    const Name01 = document.getElementById('Player53');
    const Name02 = document.getElementById('Player54');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player59").innerHTML = Name01.innerHTML;
            showPopup('win');
        
        }else{
            document.getElementById('Player57').innerHTML = Name01.innerHTML;
            showPopup('lose');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player59").innerHTML = Name02.innerHTML;
            showPopup('win');
        }else{
            document.getElementById("Player57").innerHTML = Name02.innerHTML;
            showPopup('lose');
        }
    });
    
}
/*Game 28*/
{
    const Res01 = document.getElementById('Result55');
    const Res02 = document.getElementById('Result56');

    const Name01 = document.getElementById('Player55');
    const Name02 = document.getElementById('Player56');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player58").innerHTML = Name01.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player58").innerHTML = Name02.innerHTML;
            showPopup('win');

        }else{
            showPopup('knockout');
        }
    })
    
}
/*Game 29*/
{
    const Res01 = document.getElementById('Result57');
    const Res02 = document.getElementById('Result58');

    const Name01 = document.getElementById('Player57');
    const Name02 = document.getElementById('Player58');

    Res01.addEventListener("change", ()=>{
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0){
            showPopup('default');
        
        }else if(Result01 === parseInt(Result00.value)){
            document.getElementById("Player60").innerHTML = Name01.innerHTML;
            showPopup('win');
        
        }else{
            showPopup('knockout');
        }
    });

    Res02.addEventListener("change", ()=>{
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0){
            showPopup('default');
        
        }else if(Result02 ===parseInt(Result00.value)){
            document.getElementById("Player60").innerHTML = Name02.innerHTML;
            showPopup('win');
        }else{
            showPopup('knockout');
        }
    });
    
}
/*Game 30 & 31*/
{
    const Res01 = document.getElementById('Result59');
    const Res02 = document.getElementById('Result60');

    const Name01 = document.getElementById('Player59');
    const Name02 = document.getElementById('Player60');

    Res01.addEventListener("change", () => {
        let Result01 = parseInt(Res01.value);

        if(Result01 === 0 || Result01 === 1){
            showPopup('default');
    
        }else if(Result01 === 2){
            document.getElementById("Player59").innerHTML = Name01.innerHTML;
            showPopup('win');
            
        }else if(Result01 === 3){
            showPopup('lose');

        }else if(Result01 === 4){
            showPopup('knockout');
        }
    });
    
/*This is all funky cause I did't want to redo more popup codes. Adjusted it to fit all 4 popups in one area
Logically broke my mind too*/
    Res02.addEventListener("change", () => {
        let Result02 = parseInt(Res02.value);

        if(Result02 === 0 || Result02 === 1){
            showPopup('default');

        }else if(Result02 === 2){
            document.getElementById("Player60").innerHTML = Name02.innerHTML;
            showPopup('win');
            
        }else if(Result02 === 3){
            showPopup('lose');

        }else if(Result02 === 4){
            showPopup('knockout');
        }
    });
    
}

// Preload Audio Files
const winAudio = new Audio('win.mp3');         // Replace with actual file path Win
const loseAudio = new Audio('lose.mp3');       // Replace with actual file path Lose
const knockoutAudio = new Audio('knockout.mp3'); // Replace with actual file path Knockout
const defaultAudio = new Audio('default.mp3'); // Replace with actual file path Default

// Function to show popup with specific GIF
function showPopup(eventType) {
    const popup = document.getElementById('popup');       // Popup container
    const popupGif = document.getElementById('popupGif'); // Popup GIF element
  
    // Set the appropriate GIF based on event type
    switch (eventType) {
        case 'win':
            popupGif.src = 'Win.gif'; // Replace with actual GIF path
            winAudio.play().catch(error => console.error('Audio error:', error)); // Play audio
            break;
        case 'lose':
            popupGif.src = 'Lose.gif'; // Replace with actual GIF path
            loseAudio.play().catch(error => console.error('Audio error:', error)); // Play audio
            break;
        case 'knockout':
            popupGif.src = 'Knockout.gif'; // Replace with actual GIF path
            knockoutAudio.play().catch(error => console.error('Audio error:', error)); // Play audio
            break;
        case 'default':
            popupGif.src = 'Default.gif'; // Replace with actual GIF path
            defaultAudio.play().catch(error => console.error('Audio error:', error)); // Play audio
            break;
    }
  
    // Display popup
    popup.style.display = 'block';
  
// Hide popup after 4.25 seconds
      setTimeout(() => {
      popup.style.display = 'none';
    }, 3950);
}