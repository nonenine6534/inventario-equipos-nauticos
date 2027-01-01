const assert = require("assert");
const { estado, cobertura, resumen } = require("./app.js");
const hoy = new Date("2027-01-01");
assert.strictEqual(estado({ cantidad: 4, minimo: 6, revision: "2027-06-01" }, hoy).estado, "faltante");
assert.strictEqual(estado({ cantidad: 2, minimo: 2, revision: "2026-12-15" }, hoy).estado, "revision_vencida");
assert.strictEqual(estado({ cantidad: 3, minimo: 2, revision: "2027-01-20" }, hoy).estado, "revision_proxima");
assert.strictEqual(cobertura([{ tipo: "chaleco", cantidad: 8 }], 10), 80);
assert.strictEqual(resumen([{ nombre: "X", tipo: "radio", cantidad: 2, minimo: 1, revision: "2027-06-01" }], 5, hoy).listos, 1);
console.log("5 pruebas OK");
