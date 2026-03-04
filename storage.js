export const saveTransactions = (data) => {
    localStorage.setItem('wallet_data', JSON.stringify(data));
};

export const loadTransactions = () => {
    return JSON.parse(localStorage.getItem('wallet_data')) || [];
};
