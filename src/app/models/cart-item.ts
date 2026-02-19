import { Comida } from "./comida";

export interface CartItem {
    comida: Comida;
    qty: number;
}
