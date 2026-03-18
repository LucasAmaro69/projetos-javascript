class Contador{
    constructor(){
        this.valor = 0
        this.display = document.getElementById("valor")
    }


aumentar(){
    this.valor++
    this.atualizar()
}

diminuir(){
    if(this.valor > 0){
        this.valor--
        this.atualizar()
    }
}

atualizar(){
    this.display.innerText = this.valor
    }
}

const contador = new Contador();