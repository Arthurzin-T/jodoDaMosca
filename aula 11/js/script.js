 //mapeamneto dos elemnetos  de telasa
 const mosca = document.querySelector("#mosca")
 const tempo = document.querySelector("#tempo")
 const acertos = document.querySelector("#acertos")
 const root = document.documentElement

 //variaveis de inicio
 var qtdAcertos  = 0, velocidade = 750
var minutos = 2, segundos = 0
var min = 5, max = 95  

//evento de clique sobre a mosca 
mosca.addEventListener("click", () => {
    qtdAcertos++
    acertos.innerHTML = qtdAcertos

    velocidade -= 10
    root.style.setProperty("--velocidade", velocidade/1000 + "s")
})


setInterval(() => {
    let vertical = Math.floor((Math.random()*(max - min + 1)) + min)
    let horizontal = Math.floor((Math.random()*(max - min + 1)) + min)

    root.style.setProperty("--vertical", vertical + "%")
    root.style.setProperty("--horizontal", horizontal + "%")



    console.log("Y = "+ vertical)
    console.log("x = "+ horizontal)
    console.log("velocidade = "+ velocidade)

}, velocidade);
