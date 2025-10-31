let ticketAmount = 100;
let totalTicketCount = 1450;

let price = (number) => {
    if (!number) {
        number = 0;
    }
    const currencyFormatter = new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY'
    });
    return currencyFormatter.format(number);
}

let getRewards = () => {
    let firstLevel = 2;
    let firstLevelPercent = 20;
    let levelUpgradeRatio = 2;
    let rewards = [];
    let ratio = firstLevel;
    let i = 1;
    let leftRewardRatio = totalTicketCount;
    while (leftRewardRatio > 0) {
        if (totalTicketCount / 100 * firstLevelPercent < i) {
            ratio *= levelUpgradeRatio;
        }
        if (ratio > leftRewardRatio) {

            //rewards[rewards.length - 1].ratio += leftRewardRatio;
            //break;
        }
        ratio = ratio > leftRewardRatio ? leftRewardRatio : ratio;
        rewards.push({
            level: i,
            ratio: ratio,

        });
        leftRewardRatio -= ratio;
        i++;
    }
    return rewards;
};

let totalRewardAmount = 0;
getRewards().forEach(item => {
    totalRewardAmount += item.ratio;
});

console.log(`Toplam ödül sayısı: ${getRewards().length}`);
console.log(`Toplam ödül tutarı: ${price(totalTicketCount * ticketAmount)}`);
console.log(`Toplam dağıtılan ödül tutarı: ${price(totalRewardAmount * ticketAmount)}`);

getRewards().forEach(item => {
    console.log(`${item.ratio.toFixed(2)}x: ${price(item.ratio * ticketAmount)}`);
});