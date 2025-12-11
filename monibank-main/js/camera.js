const botaoIniciarCamera = document.querySelector("[data-video-botao]")
const campoCamera = document.querySelector("[data-camera]")
const video = document.querySelector("[data-video]")
const botaoTirarFoto = document.querySelector("[data-tirar-foto]")
const canvas = document.querySelector("[data-video-canvas]")
const mensagem = document.querySelector("[data-mensagem]")
let imagemURL = ""
const botaoEnviarFoto = document.querySelector("[data-enviar-foto]")


botaoIniciarCamera.addEventListener("click", async function name(params) {
    try {
        const iniciarVideo = await navigator.mediaDevices.getUserMedia({video: true, audio: false})
    
        botaoIniciarCamera.style.display = "none"
        campoCamera.style.display = "block"
    
        video.srcObject = iniciarVideo
    } catch (error) {
        alert("Não foi possível iniciar a câmera. Verifique se ela está conectada e se você permitiu o acesso.");
        console.error(error);
    }
})

botaoTirarFoto.addEventListener("click", function() {
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height)
    mensagem.style.display = "block"

    imagemURL = canvas.toDataURL("image/jpeg")

    campoCamera.style.display = "none"
    mensagem.style.display = "block"
})

botaoEnviarFoto.addEventListener("click", () => {
    const receberDadosExistentes = localStorage.getItem("cadastro")
    const converteRetorno= JSON.parse(receberDadosExistentes)

    converteRetorno.imagem = imagemURL

    localStorage.setItem("cadastro", JSON.stringify(converteRetorno))
    
    window.location.href = "./abrir-conta-form-3.html"
})