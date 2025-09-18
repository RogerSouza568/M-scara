function telefone() {
    var tele = document.getElementById("Tel").value
    if (tele[0] != "(") {
        if (tele[0] != undefined) {
            document.getElementById("Tel").value = "(" + tele[0]
        }
    }

    if (tele[3] != ")") {
        if (tele[3] != undefined) {
            document.getElementById("Tel").value = tele.slice(0, 3) + ")" + tele[3]
        }
    }
    if (tele[4] != " ") {
        if (tele[4] != undefined) {
            document.getElementById("Tel").value = tele.slice(0, 4) + " " + tele[4]
        }
    }
    if (tele[6] != " ") {
        if (tele[6] != undefined) {
            document.getElementById("Tel").value = tele.slice(0, 6) + " " + tele[6]
        }
    }
    if (tele[11] != "-") {
        if (tele[11] != undefined) {
            document.getElementById("Tel").value = tele.slice(0, 11) + "-" + tele[11]
        }
    }
}

function mascara_cep() {
    var CEP = document.getElementById("cep").value
    if (CEP[2] != ".") {
        if (CEP[2] != undefined) {
            document.getElementById("cep").value = CEP.slice(0, 2) + "." + CEP[2]
        }
    }
    if (CEP[6] != "-") {
        if (CEP[6] != undefined) {
            document.getElementById("cep").value = CEP.slice(0, 6) + "-" + CEP[6]
        }
    }
}

function mascara_cnpj() {
    var cnpj = document.getElementById("CNPJ").value
    if (cnpj[2] != ".") {
        if (cnpj[2] != undefined) {
            document.getElementById("CNPJ").value = cnpj.slice(0, 2) + "." + cnpj[2]
        }
    }
    if (cnpj[6] != ".") {
        if (cnpj[6] != undefined) {
            document.getElementById("CNPJ").value = cnpj.slice(0, 6) + "." + cnpj[6]
        }
    }
    if (cnpj[10] != "/") {
        if (cnpj[10] != undefined) {
            document.getElementById("CNPJ").value = cnpj.slice(0, 10) + "/" + cnpj[10]
        }
    }
    if (cnpj[14] != "-") {
        if (cnpj[14] != undefined) {
            document.getElementById("CNPJ").value = cnpj.slice(0, 14) + "-" + cnpj[14]
        }
    }
}

function mascara_cpf() {
    var cpf = document.getElementById("CPF").value
    if (cpf[3] != ".") {
        if (cpf[3] != undefined) {
            document.getElementById("CPF").value = cpf.slice(0, 3) + "." + cpf[3]
        }
    }
    if (cpf[7] != ".") {
        if (cpf[7] != undefined) {
            document.getElementById("CPF").value = cpf.slice(0, 7) + "." + cpf[7]
        }
    }
    if (cpf[11] != "-") {
        if (cpf[11] != undefined) {
            document.getElementById("CPF").value = cpf.slice(0, 11) + "-" + cpf[11]
        }
    }
}

function mascara_codigo() {
    var cd = document.getElementById("Cod").value
    if (cd[2] != "_") {
        if (cd[2] != undefined) {
            document.getElementById("Cod").value = cd.slice(0, 2) + "_" + cd[2]
        }
    }
    if (cd[5] != "/") {
        if (cd[5] != undefined) {
            document.getElementById("Cod").value = cd.slice(0, 5) + "/" + cd[5]
        }
    }
    if (cd[6] != "/") {
        if (cd[6] != undefined) {
            document.getElementById("Cod").value = cd.slice(0, 6) + "/" + cd[6]
        }
    }
    if (cd[10] != "-") {
        if (cd[10] != undefined) {
            document.getElementById("Cod").value = cd.slice(0, 10) + "-" + cd[10]
        }
    }
    if (cd[14] != ".") {
        if (cd[14] != undefined) {
            document.getElementById("Cod").value = cd.slice(0, 14) + "." + cd[14]
        }
    }
    if (cd[15] != 9) {
        if (cd[15] != undefined) {
            document.getElementById("Cod").value = cd.slice(0, 15) + 9 + cd[15]
        }
    }
    if (cd[16] != ".") {
        if (cd[16] != undefined) {
            document.getElementById("Cod").value = cd.slice(0, 16) + "." + cd[16]
        }
    }
}

document.querySelectorAll(".travanum").forEach(function (input) {
    input.addEventListener("input", function () {
        this.value = this.value.replace(/[^0-9.\-\/()_ ]/g, "")
    })
})

document.getElementById("formulario").addEventListener("submit", function (e) {
    e.preventDefault()
    document.getElementById("enviar").style.display = "flex"
    document.getElementById("form").style.backgroundColor = "rgba(0, 0, 0, 0.75)"
    document.querySelectorAll("#form input").forEach(function (input) {
        input.style.backgroundColor = "rgba(0,0,0,0.3)";
    });
    let envia = this
    setTimeout(function () {
        envia.submit();
    }
        , 2000);
})