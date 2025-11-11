 let timer; 
 let isrunning = false; 
 let hours = 0; 
 let minutes = 0; 
 let seconds = 0; 


 const display = document.getElementById('watch-case'); 
 const startbtn = document.getElementById('start-btn'); 
 const resetbtn = document.getElementById('reset-btn');
 const stopbtn = document.getElementById('stop-btn');

// update values on the display
 function updatedisplay(){
    let h = hours.toString().padStart(2,'0');
    let m = minutes.toString().padStart(2,'0');
    let s = seconds.toString().padStart(2,'0');
    display.textContent = `${h}:${m}:${s}`;

 }


// Start the timer
 function StartTimer(){
    if(!isrunning){
        isrunning = true; 

        timer = setInterval(() => {
            seconds++; 
            if(seconds ===60){
                seconds = 0; 
                minutes++; 
            }
            if(minutes === 60){
                minutes = 0; 
                hours++;
            }
            updatedisplay(); 
        }, 1000);
    }
 }

 // stop the timer 
 function StopTimer(){
    isrunning = false; 
    clearInterval(timer); 
 }

 // reset the timer 
 function ResetTimer(){
    StopTimer(); 
    hours = 0; 
    minutes = 0; 
    seconds = 0; 
    updatedisplay(); 

 }

 startbtn.addEventListener("click",StartTimer); 
 resetbtn.addEventListener("click",ResetTimer);
 stopbtn.addEventListener("click", StopTimer); 
