// ===== SELEÇÃO DE ELEMENTOS =====
const inputTexto = document.querySelector(".input-texto")
const traducaoTexto = document.querySelector(".traducao")
const idiomaSelect = document.querySelector(".idioma")
const btnTraduzir = document.querySelector("button:first-of-type")
const btnMicrofone = document.querySelector("button:last-of-type")
const resultado = document.querySelector(".resultado")

// ===== FUNÇÃO TRADUZIR =====
async function traduzir() {
    let texto = inputTexto.value.trim()

    if (texto === "") {
        mostrarErro("Digite algo para traduzir!")
        return
    }

    btnTraduzir.classList.add("carregando")
    resultado.classList.remove("erro", "sucesso")

    try {
        let endereco =
            "https://api.mymemory.translated.net/get?q=" +
            encodeURIComponent(texto) +
            "&langpair=pt-BR|" +
            idiomaSelect.value


        if (!idiomaSelect.value) {
            mostrarErro("Selecione um idioma para traduzir!")
            return
        }

        let resposta = await fetch(endereco)

        if (!resposta.ok) {
            throw new Error("Erro na conexão")
        }

        let dados = await resposta.json()

        if (dados.responseStatus === 200) {
            mostrarSucesso(dados.responseData.translatedText)
        } else {
            throw new Error("Erro na tradução")
        }

    } catch (erro) {
        mostrarErro("Ops! Algo deu errado 😢")
        console.error(erro)
    } finally {
        btnTraduzir.classList.remove("carregando")
    }
}

// ===== FUNÇÃO OUVIR VOZ =====
function ouvirVoz() {
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
        mostrarErro("Seu navegador não suporta reconhecimento de voz")
        return
    }

    const reconhecimento = new SpeechRecognition()
    reconhecimento.lang = "pt-BR"
    reconhecimento.continuous = false

    btnMicrofone.classList.add("gravando")

    reconhecimento.onresult = (evento) => {
        inputTexto.value = evento.results[0][0].transcript
        btnMicrofone.classList.remove("gravando")
        traduzir()
    }

    reconhecimento.onerror = () => {
        btnMicrofone.classList.remove("gravando")
        mostrarErro("Erro ao usar o microfone")
    }

    reconhecimento.start()
}

// ===== FEEDBACK VISUAL =====
function mostrarSucesso(texto) {
    resultado.classList.remove("erro")
    resultado.classList.add("sucesso")
    traducaoTexto.textContent = texto
}

function mostrarErro(mensagem) {
    resultado.classList.remove("sucesso")
    resultado.classList.add("erro")
    traducaoTexto.textContent = mensagem
}

// ===== ATALHO DE TECLADO =====
inputTexto.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        traduzir()
    }
})

