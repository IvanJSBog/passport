import {Buffer} from "node:buffer";
import {timingSafeEqual} from "node:crypto";

export function constantTimeEqual(a:string, b:string) {
    const bufA = Buffer.from(a)
    const bufB = Buffer.from(b)
    if (bufB.length !== bufA.length) return false
    return timingSafeEqual(bufB, bufA)
}
