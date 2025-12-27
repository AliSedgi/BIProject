const formatCurrency = (value) => {
    // Assuming Iranian Toman (T) as per request
    return new Intl.NumberFormat('en-US').format(value) + ' T';
};

const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
};