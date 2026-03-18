class Calculadora{

    constructor(){
        this.display = document.getElementById("display")
        this.valor = ""
    }

    adicionar(valor){
        this.valor += valor
        this.atualizar()
    }

    calcular(){
        try{
            this.valor = eval(this.valor).toString()
            this.atualizar()
        }catch{
            this.valor = "Erro"
            this.atualizar()
        }
    }
    limpar(){
        this.valor = ""
        this.atualizar()
    }
    
    apagar(){
        this.valor = this.valor.slice(0, -1)
        this.atualizar()
    }
    
    atualizar(){
        this.display.value = this.valor
    }
}

const calc = new Calculadora()