function Calcular() {
    //alert(frm_Temp.cmb_Esca.value);
    let centigrados = parseFloat(frm_Temp.txt_Cels.value);
    let resultado;
    let op = frm_Temp.cmb_Esca.value;
    switch (op) {
        case "1":
            resultado = (centigrados * 9/5) + 32;
            frm_Temp.txt_Esca.value = "°F";
            break;
        case "2":
            resultado = centigrados;
            frm_Temp.txt_Esca.value = "°C";
            break;
        case "3":
            resultado = centigrados + 273.1;
            frm_Temp.txt_Esca.value = "°K";
            break;
        default:
            break;
    }
    frm_Temp.txt_Res.value = resultado;
}