export default {
    price(number) {
        const currencyFormatter = new Intl.NumberFormat('tr-TR', {
            style: 'currency',
            currency: 'TRY'
        });
        return currencyFormatter.format(number);
    }
}