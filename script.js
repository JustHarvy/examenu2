let ciudades = [], m = [];

btnAgregar.addEventListener("click", agregar);
btnBuscar.addEventListener("click", calcular);

function agregar() {
  let n = nombre.value.trim();
  if (!n || ciudades.includes(n)) return alert("Nombre inválido");
  let fila = ciudades.map((c, i) => +document.getElementById("d" + i).value || 0);
  m.forEach((f, i) => f.push(fila[i]));
  m.push([...fila, 0]);
  ciudades.push(n);
  nombre.value = "";
  mostrar();
}

function mostrar() {
  distancias.innerHTML = ciudades.map((c, i) =>
    `<label>${c}: Distancia</label><input id="d${i}" type="number">`).join("");
  let op = ciudades.map((c, i) => `<option value="${i}">${c}</option>`).join("");
  inicio.innerHTML = fin.innerHTML = op;
  lista.textContent = ciudades.join(", ");
}

function calcular() {
  let n = ciudades.length, a = +inicio.value, b = +fin.value;
  if (n < 2 || a == b) return;
  let d = Array(n).fill(Infinity), p = Array(n).fill(-1), v = Array(n).fill(false);
  d[a] = 0;
  for (let k = 0; k < n; k++) {
    let u = -1;
    for (let i = 0; i < n; i++) if (!v[i] && (u < 0 || d[i] < d[u])) u = i;
    v[u] = true;
    for (let i = 0; i < n; i++)
      if (m[u][i] && d[u] + m[u][i] < d[i]) { d[i] = d[u] + m[u][i]; p[i] = u; }
  }
  if (d[b] == Infinity) return resultado.textContent = "No hay ruta";
  let r = [];
  for (let i = b; i >= 0; i = p[i]) r.unshift(ciudades[i]);
  let tipo = r.length == 2 ? "directa" : "compuesta";
  resultado.textContent = `Ruta ${tipo}: ${r.join(" → ")} = ${d[b]} km`;
}
