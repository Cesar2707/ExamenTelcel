export interface Client{
    id: number;
    nombre: string;
    ap_paterno: string;
    ap_materno: string;
    fecha_nacimiento: string;
    edad?: number; //el ? lo hace opcional
    celular: string;
    correo: string;
    nss: string;
    curp: string;

}