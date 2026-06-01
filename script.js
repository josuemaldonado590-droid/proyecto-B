const paginas = document.querySelectorAll(".pagina");

let actual = 0;

function mostrarPagina(){

    paginas.forEach(p=>{
        p.classList.remove("activa");
    });

    paginas[actual].classList.add("activa");
}

function siguientePagina(){

    if(actual < paginas.length - 1){
        actual++;
        mostrarPagina();
    }
}

function anteriorPagina(){

    if(actual > 0){
        actual--;
        mostrarPagina();
    }
}

mostrarPagina();

const musica =
document.getElementById("musica");

const boton =
document.getElementById("musicaBtn");

boton.addEventListener("click",()=>{

    if(musica.paused){

        musica.play();
        boton.innerHTML="⏸️ Pausar";

    }else{

        musica.pause();
        boton.innerHTML="🎵 Música";
    }

});