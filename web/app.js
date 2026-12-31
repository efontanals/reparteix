const formulari = document.querySelector("#formulari");
const resultat = document.querySelector("#resultat");
const euros = new Intl.NumberFormat("ca-ES", { style: "currency", currency: "EUR" });

formulari.addEventListener("submit", (esdeveniment) => {
  esdeveniment.preventDefault();
  const dades = new FormData(formulari);
  resultat.replaceChildren();

  try {
    const { total, parts } = reparteix(
      Number(dades.get("import")),
      Number(dades.get("persones")),
      Number(dades.get("propina"))
    );
    const titol = document.createElement("p");
    titol.textContent = `Total amb propina: ${euros.format(total)}`;
    const llista = document.createElement("ol");
    for (const part of parts) {
      const element = document.createElement("li");
      element.textContent = euros.format(part);
      llista.append(element);
    }
    resultat.append(titol, llista);
  } catch (error) {
    resultat.textContent = error.message;
  }
});
