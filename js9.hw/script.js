let now = () => {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let secondes = now.getSeconds();

    document.getElementById('clockBlock').innerHTML =
     hours + ":" + minutes + ":" + secondes
    
    if(hours <10){hours = '0' + hours;}
    if(minutes <10){minutes = '0' + minutes;}
    if(secondes <10){secondes = '0' + secondes;}
}
setInterval(()=>{
now ()
},1000)

now()