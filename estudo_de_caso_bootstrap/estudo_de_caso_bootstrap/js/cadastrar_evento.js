document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("formulario_evento");
    const containerFormulario = document.getElementById("container_formulario");
    const btnCancelar = document.getElementById("btn_cancelar");
    const btnEnviar = document.getElementById("btn_envia_formulario_evento");

    
    const infoDiv = document.createElement("div");
    infoDiv.classList.add("alert", "mt-3");
    containerFormulario.appendChild(infoDiv);

    function mostrarMensagem(texto, tipo = "success") {
        infoDiv.className = `alert alert-${tipo} mt-3`;
        infoDiv.innerHTML = texto;
    }

    
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const mandar = btnEnviar.value;
        const nome = document.getElementById("nome").value.trim();
        const carga = Number(document.getElementById("carga_horaria").value);
        const valor = Number(document.getElementById("valor").value);
        const dataInicio = document.getElementById("data_inicio").value;
        const dataFim = document.getElementById("data_fim").value;
        const descricao = document.getElementById("descricao").value.trim();

        
        if (!nome || !carga || !valor || !dataInicio || !dataFim || !descricao) {
            mostrarMensagem("❌ Preencha todos os campos.", "danger");
            return;
        }

        if (carga <= 0 || valor <= 0) {
            mostrarMensagem("❌ Carga horária e valor devem ser maiores que 0.", "danger");
            return;
        }

        if (dataInicio > dataFim) {
            mostrarMensagem("❌ A data de início não pode ser maior que a data final.", "danger");
            return;
        }

        mostrarMensagem(`
            ✅ Evento cadastrado com sucesso!<br>
            <b>${nome}</b><br>
            Carga horária: ${carga}h<br>
            Valor: R$ ${valor.toFixed(2)}<br>
            Período: ${dataInicio} até ${dataFim}<br>
            Descrição: ${descricao}
        `, "success");

        form.reset();
    });

    
    btnCancelar.addEventListener("click", function (e) {
        e.preventDefault();
        form.reset();
        mostrarMensagem("✔ Formulário limpo.", "secondary");
    });

});