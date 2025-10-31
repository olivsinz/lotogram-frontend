export default {
    form: {},
    getRandomTicket() {
        const amounts = ["5", "10", "25", "50", "100", "500", "1000"];
        const numbers = [];
        function getRandomUniqueNumber() {
            let number;
            do {
                number = Math.floor(Math.random() * 101);
            } while (numbers.includes(number));

            numbers.push(number);
            return number;
        }
        for (let i = 0; i < 6; i++) {
            getRandomUniqueNumber();
        }
        numbers.sort((a, b) => a - b);
        return {
            amount: amounts[Math.floor(Math.random() * amounts.length)],
            number: numbers.join(" "),
        };
    },
}