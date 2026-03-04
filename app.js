import * as Storage from './storage.js';
import * as UI from './ui.js';
import { initExpenseChart } from './charts.js';

let state = {
    transactions: Storage.loadTransactions(),
    currency: 'XAF'
};

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', () => {
    UI.updateTable(state.transactions, state.currency);
    // ... event listeners
});
