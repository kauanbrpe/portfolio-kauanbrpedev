const NASCIMENTO = { ano: 2006, mes: 7, dia: 1 }; // mês começa em 0: 7 = agosto

export function calcularIdade(hoje = new Date()) {
    const idade = hoje.getFullYear() - NASCIMENTO.ano;
    const aniversario = new Date(hoje.getFullYear(), NASCIMENTO.mes, NASCIMENTO.dia);

    return hoje < aniversario ? idade - 1 : idade;
}
