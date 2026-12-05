// Exportamos la clase "Sanitizer" que nos protege de dos cosas: Javascript y SQL
export class Sanitizer {
    // Bloqueamos cosas como <script> porque si alguien las mete en el formulario se ejecutaría. Es static para no tener que hacer new Santitizer()
    static limpiarEntrada(texto: string): boolean {
        const peligrosas: string[] = ["<script>", "javascript:","onerror=","onload=" ,"<", ">"];
        const minusculas = texto.toLowerCase(); // Es importante pasar el texto a minúsculas para que si alguien escribe <SCRIPT> no se cuele

        for (let i = 0; i < peligrosas.length; i++) {
            if (minusculas.includes(peligrosas[i])) {
                return false;
            }
        }

        return true;

    }

    // Capamos la entrada de SQL. No tenemos base de datos, pero simulamos la API para que no puedan borrar las tablas ni entrar sin contraseña
    static comprobarSQL(texto: string): boolean {
        const sql: string[] = ["' or '1'='1", "--", "; drop", "union select"];
        const minusculas = texto.toLowerCase();

        for (let i = 0;  i < sql.length; i++) {
            if (minusculas.includes(sql[i])) {
                return false;
            }
        }

        return true;

    }
}