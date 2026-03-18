class Lampada{

    constructor(){
        this.div = document.getElementById("lampada")
        this.estado = true;
    }

        ligar() {
            this.div.classList.remove("desligada")
            this.div.classList.add("ligada")
            this.estado = true 
        }
        desligar(){
            this.div.classList.remove("ligada")
            this.div.classList.add("desligada")
            this.estado = false
        }
    }
const lampada = new Lampada()