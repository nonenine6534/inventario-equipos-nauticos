// Inventario de equipos náuticos: chalecos, bengalas, radios y revisiones.
// Un equipo puede estar completo en cantidad y aun así no servir si su
// revisión venció: por eso se cruzan cantidad mínima y fecha de revisión.
const DIA = 86400000;
function estado(e, hoy = new Date()) {
  const dias = Math.floor((new Date(e.revision) - hoy) / DIA);
  if (e.cantidad < e.minimo) return { estado: "faltante", dias, faltan: e.minimo - e.cantidad };
  if (dias < 0) return { estado: "revision_vencida", dias, faltan: 0 };
  if (dias <= 30) return { estado: "revision_proxima", dias, faltan: 0 };
  return { estado: "ok", dias, faltan: 0 };
}
function cobertura(equipos, tripulantes) {
  const chalecos = equipos.find(e => e.tipo === "chaleco");
  if (!chalecos || tripulantes <= 0) return 0;
  return Math.min(100, Math.round(chalecos.cantidad / tripulantes * 100));
}
function resumen(equipos, tripulantes, hoy = new Date()) {
  const detalle = equipos.map(e => ({ nombre: e.nombre, ...estado(e, hoy) }));
  return { detalle, coberturaChalecos: cobertura(equipos, tripulantes),
    listos: detalle.filter(d => d.estado === "ok").length, total: equipos.length };
}
if (require.main === module) {
  const hoy = new Date("2027-01-01");
  const equipos = [
    { nombre: "Chalecos salvavidas", tipo: "chaleco", cantidad: 12, minimo: 10, revision: "2027-06-01" },
    { nombre: "Bengalas de mano", tipo: "senal", cantidad: 4, minimo: 6, revision: "2027-03-01" },
    { nombre: "Radio VHF portátil", tipo: "radio", cantidad: 2, minimo: 2, revision: "2026-12-15" },
    { nombre: "Extintor", tipo: "incendio", cantidad: 3, minimo: 2, revision: "2027-01-20" },
  ];
  console.log(JSON.stringify(resumen(equipos, 10, hoy), null, 2));
}
module.exports = { estado, cobertura, resumen };
