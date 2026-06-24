
// comentario


console.log("JS carregado");



const botaoTema = document.getElementById("tema");

if (botaoTema) {

    botaoTema.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

    });

}



const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menu");

if (btnMenu && menu) {

    btnMenu.addEventListener("click", () => {

        if (menu.style.display === "block") {

            menu.style.display = "none";

        } else {

            menu.style.display = "block";

        }

    });

}



let visitas = sessionStorage.getItem("visitas");

if (visitas === null) {

    visitas = 1;

} else {

    visitas++;

}

sessionStorage.setItem("visitas", visitas);

const contador = document.getElementById("contador");

if (contador) {

    contador.innerHTML =
        "Você visitou esta página " + visitas + " vez(es).";

}



const topo = document.getElementById("topo");

if (topo) {

    window.onscroll = function () {

        if (document.documentElement.scrollTop > 300) {

            topo.style.display = "block";

        } else {

            topo.style.display = "none";

        }

    };

    topo.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}