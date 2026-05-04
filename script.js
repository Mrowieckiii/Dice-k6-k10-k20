const select = document.getElementById('dice');
const btn = document.getElementById('roll');
const display = document.getElementById('result');
const history = document.getElementById('history-list')
const del = document.getElementById('delete')



btn.addEventListener('click', function(){
    let sciany = Number(select.value)
    let wynik = Math.floor(Math.random() * sciany ) + 1;
    display.textContent = wynik;
    history.innerHTML += "<li>Wyrzucono: " + wynik +  "</li>";

    
    if (wynik ===  sciany){
        display.style.color = "gold"
        display.style.textShadow = " 0 0 15px gold"
    } else if (wynik !== sciany){
        display.style.color = "white"
        display.style.textShadow = "none"
    }

   // if(wynik === 20){
     //   display.style.color = "gold"
    //} else if (wynik < 20){
      //  display.style.color ="White"
    //}
})

del.addEventListener('click', function(){
    if(history.lastElementChild){
     history.lastElementChild.remove();
    }
})