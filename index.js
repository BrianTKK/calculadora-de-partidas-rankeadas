function winsAndLosses(wins, losses) {
    return wins - losses;
}

function rankFinder(rankNumber) {
    if (rankNumber <= 10) {
        return "Ferro";
    } else if (rankNumber <= 20) {
        return "Bronze";
    } else if (rankNumber <= 50) {
        return "Prata";
    } else if (rankNumber <= 80) {
        return "Ouro";
    } else if (rankNumber <= 90) {
        return "Diamante";
    } else if (rankNumber <= 100) {
        return "Lendário";
    } else if (rankNumber >= 101) {
        return "Imortal";
    } else {
        return "Erro: Rank inválido";
    }
}

let winBalance = winsAndLosses(80, 5);
let heroRank = rankFinder(winBalance);

console.log(`O Herói tem de saldo de ${winBalance} está no nível de ${heroRank}.`);


