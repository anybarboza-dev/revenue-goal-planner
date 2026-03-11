const form =
document.getElementById("formulario")
const mensagem = 
document.getElementById("mensagem")

form.addEventListener("submit" ,
    function(event) {

        event.preventDefault();

        const empresa =
        document.getElementById("empresa").value;
        const faturamentoAtual = 
        Number(document.getElementById("faturamentoAtual").value);
        const metaFaturamento =
        Number(document.getElementById("metaFaturamento").value);

        mensagem.style.display = "block";

        if(metaFaturamento > faturamentoAtual){

            mensagem.textContent = `Meta válida! A empresa ${empresa} tem uma maior que o faturamento atual.`;
            mensagem.className = "sucesso";

            form.reset();

            setTimeout(() => {
                mensagem.style.display = "none";
            }, 4000);

            }else{

                mensagem.textContent = `Meta inválida! A meta da empresa ${empresa} precisa ser mais que o faturamento atual.`;
                mensagem.className = "erro";

                setTimeout(() => {
                mensagem.style.display = "none";
            }, 4000);

            }
    });