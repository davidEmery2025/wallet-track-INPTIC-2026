export const updateTable = (transactions, currency) => {
    const container = document.getElementById('tx-table-body');
    container.innerHTML = transactions.map(t => `
        <tr>
            <td>${t.date}</td>
            <td>${t.category}</td>
            <td class="${t.type === 'Dépense' ? 'text-red' : 'text-green'}">
                ${t.amount} ${currency}
            </td>
        </tr>
    `).join('');
};
