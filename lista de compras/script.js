class Listadcompras{

    constructor(){
        this.input = document.getElementById("item")
        this.lista = document.getElementById("lista")
    }
    
    adicionar(){
        const texto = this.input.value.trim()
        if(texto === "") return
    const li = document.createElement("li")
    li.innerText = texto

    const botao = document.createElement("button")
    botao.innerText = "Excluir"
    botao.classList.add ("btn-excluir")

    botao.onclick = () => {
        li.remove()
    } 

    li.appendChild(botao)
    this.lista.appendChild(li)

    this.input.value = ""
    }
}
const lista = new Listadcompras()