
/*const audio = new Audio("song/ed-sheeran.mp3");
audio.loop = true ;
function lancerMusique() {
    const reponse = confirm ("voulez vous activer l'ambiance sonore?");

    if(reponse) {
        audio.play ()
    .then(() => {
      console.log("Musique lancée avec succès !");  
    })
  .catch(error =>{
    console.error("Le navigateur bloque encore: ", error);
    alert("Cliquez n'importe ou sur la page pour lancer le son")
  });
} 
}
window.addEventListener("load",()=>{
    setTimeout(lancerMusique,1000);
});*/
const audio = new Audio("song/ed-sheeran.mp3"); 

audio.loop = true;

function lancerMusique() {

    const reponse = confirm("Voulez-vous activer l'ambiance sonore ?");

    if (reponse) {
        audio.play()
            .then(() => {
                console.log("Musique lancée avec succès !");
            })
            .catch(error => {
                console.error("Le navigateur bloque encore : ", error);
                alert("Cliquez n'importe où sur la page pour lancer le son.");
            });
    }
}

window.addEventListener('load', () => {
    setTimeout(lancerMusique, 1000);
});
 
