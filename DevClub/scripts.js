let inputTexto = document.querySelector(".input-texto")
let traducao = document.querySelector(".traducao")
let idioma = document.querySelector(".idioma")

async function traduzir() {

    let endereco = "https://api.mymemory.translated.net/get?q="
        + inputTexto.value
        + "&langpair=pt-BR|"
        + idioma.value

    let resposta = await fetch(endereco)

    let dados = await resposta.json()

    traducao.innerHTML = dados.responseData.translatedText
}
function ouvirVoz() {
    let voz = window.webkitSpeechRecognition

    let reconhecimento = new voz()

    reconhecimento.lang = "pt-BR"

    reconhecimento.onresult = (evento) => {
        let textoTranscricao = evento.results[0][0].transcript

        inputTexto.textContent = textoTranscricao

        traduzir()

    }
    reconhecimento.start()
}