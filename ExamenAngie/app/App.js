const btnAceptar= document.getElementById("btnAceptar");
const nombre=document.getElementById("nombre");
const correo=document.getElementById("correo");
const edad=document.getElementById("edad");
const pais= document.getElementById("pais");
const resultado=document.getElementById("resultado");

const nG=localStorage.getItem("nombreUsuario");
if(nG!==""){
    nombre.value=nG;
    resultado.textContent=`Hola ${nG}`;

}

function guardad(){
    const Nombree=nombre.value;
    const Correoo=correo.value;
    const Edadd=edad.value;
    const Paiss=pais.value;

    if(Nombree==""||Correoo==""||Edadd==""||Paiss==""){
        resultado.textContent="Debes llenar todos los campos";
    }else{
        localStorage.setItem("nombreUsuario",Nombree);
        resultado.textContent=`Hola ${Nombree}`;
    

    }
}
btnAceptar.addEventListener("click",guardad);