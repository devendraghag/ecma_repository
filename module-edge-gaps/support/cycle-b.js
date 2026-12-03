import { first } from "./cycle-a.js";
export function second() {
    return first();
}
