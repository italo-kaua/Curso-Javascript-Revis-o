const pessoa = {
  nome: "Isa",
  idade: 17,
  endereco: {
    logradouro: "Rua Legal",
    numero: 123,
  },
};

const { nome, idade } = pessoa;
console.log(pessoa);

const { nome: n, idade: i } = pessoa;

console.log(n, i);

const { sobrenome, peso = true } = pessoa;
console.log(sobrenome, peso);

const {
  endereco: { logradouro, numero, cep },
} = pessoa;
console.log(logradouro, numero, cep);
