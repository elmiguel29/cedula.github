function validarCedula() {

    let cedula = document.getElementById("cedula").value;
    let resultado = document.getElementById("resultado");

    if(cedula.length != 11 || isNaN(cedula)){
        resultado.innerHTML = "FORMATO CEDULA ES INCORRECTO!!";
        return;
    }

    let suma = 0;
    let multiplicador = [1,2,1,2,1,2,1,2,1,2];

    for(let i = 0; i < 10; i++){

        let num = parseInt(cedula[i]) * multiplicador[i];

        if(num > 9){
            num = Math.floor(num/10) + (num % 10);
        }

        suma += num;
    }

    let digito = (10 - (suma % 10)) % 10;

    if(digito == cedula[10]){
        resultado.innerHTML = "CÉDULA ES CORRECTA";
    }else{
        resultado.innerHTML = "CÉDULA ES INCORRECTA";
    }


}
