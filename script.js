const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");
const musica = document.getElementById("musica");
const track = document.querySelector(".carrusel-track");

let index = 0;

/* ACTIVAR MUSICA AL PRIMER CLICK */

document.addEventListener("click", function(){
    musica.play();
}, { once: true });

/* BOTON QUE SE ESCAPA */

boton.addEventListener("mouseover", function(){

    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);

    boton.style.left = x + "px";
    boton.style.top = y + "px";

});

/* MENSAJE CUANDO ATRAPAN EL BOTON */

boton.addEventListener("click", function(){

mensaje.innerHTML = `
<p>
💜 Liss, primero que nada espero te guste ;-;<br><br>

Es poco con todo lo que haces por mí. Eres una gran amiga, hiciste mucho por mí.
Te conté cosas de mi vida y de mis miedos pero nunca me criticaste.<br><br>

Me escuchaste llorar y nunca me dijiste que soy débil.
Te hablo de lo más sincero de mí: te quiero.<br><br>

Eres la mejor amiga que nunca pensé que tendría.
En estos días de verdad te agarré confianza.<br><br>

En estos días difíciles que pasé solo tú fuiste la que estuvo en mi mente.
No puedo pedir más que de verdad nunca quieras perder esta amistad.<br><br>

Espero algún día poder darte un gran abrazo brosito 💜
</p>

<img src="Captuffra.png" class="fotoMensaje">
`;

});

/* CARRUSEL DESLIZANTE */

function moverCarrusel(){

    index++;

    if(index >= 3){
        index = 0;
    }

    track.style.transform = `translateX(-${index * 100}%)`;

}

setInterval(moverCarrusel, 3000);