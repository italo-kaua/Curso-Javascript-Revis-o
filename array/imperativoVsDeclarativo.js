const alunos = [
  { nome: "João", nota: 7.9 },
  { nome: "Maria", nota: 9.2 },
];

//  Imperativo
let total1 = 0;
for (let i = 0; i < alunos.length; i++) {
  total1 += alunos[i].nota;
}

console.log(total1 / alunos.length);

//  Declarativo
const getNota = (alunos) => alunos.nota;
// total atual
const soma = (total, atual) => total + atual;
// map e reduce
const total12 = alunos.map(getNota).reduce(soma);
// console
console.log(total12 / alunos.length);
