let classeHeroi = {
  nome: "Juan",
  idade: 23,
  classe: "Ninja",
};

function atacar(classe) {
  if (classe === "Mago") {
    return (classe = "magia");
  } else if (classe === "Guerreiro") {
    return (classe = "espada");
  } else if (classe === "Ninja") {
    return (classe = "shuriken");
  } else if (classe === "Monge") {
    return (classe = "artes marciais");
  }
}

console.log(
  `O ${classeHeroi.classe} atacou usando ${atacar(classeHeroi.classe)}`
);
