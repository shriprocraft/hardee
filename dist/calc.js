(() => {
  const box = document.querySelector('[data-calc]');
  if (!box) return;
  const form = box.querySelector('form'), out = box.querySelector('.result'), button = form.querySelector('button');
  const money = (n) => n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 });
  const payment = (p, r, n) => (r === 0 ? p / n : (p * r) / (1 - (1 + r) ** -n));

  function run(amount, rate, periods, pay) {
    let balance = amount, interest = 0, count = 0;
    const rows = [];
    while (balance > 0.005 && count < periods) {
      const i = balance * rate, principal = Math.min(balance, pay - i);
      balance -= principal; interest += i; count++;
      rows.push({ principal, interest: i, balance: Math.max(0, balance) });
    }
    return { rows, interest, count };
  }

  const years = (months) => `${Math.floor(months / 12)} yrs ${months % 12} mths`;
  let monthly = [];
  const calculators = {
    repayment(v) {
      const rate = v.rate / 100 / v.freq, n = v.years * v.freq, pay = payment(v.amount, rate, n);
      const result = run(v.amount, rate, n, pay);
      monthly = run(v.amount, v.rate / 1200, v.years * 12, payment(v.amount, v.rate / 1200, v.years * 12)).rows;
      const label = { 12: 'Monthly', 26: 'Fortnightly', 52: 'Weekly' }[v.freq];
      return [[`${label} repayment`, money(pay)], ['Total interest', money(result.interest)], ['Total repaid', money(v.amount + result.interest)], ['Loan term', `${v.years} years`]];
    },
    extra(v) {
      const rate = v.rate / 1200, n = v.years * 12, pay = payment(v.amount, rate, n);
      const base = run(v.amount, rate, n, pay), more = run(v.amount, rate, n, pay + v.extra);
      return [['New monthly repayment', money(pay + v.extra)], ['Interest saved', money(base.interest - more.interest)], ['Paid off in', years(more.count)], ['Time saved', years(base.count - more.count)]];
    },
    borrow(v) {
      const spare = v.income - v.expenses - v.debts;
      if (spare <= 0) return 'Your expenses and debts are equal to or higher than your income, so no estimate can be shown.';
      const rate = v.rate / 1200, n = v.years * 12;
      const amount = rate === 0 ? spare * n : (spare * (1 - (1 + rate) ** -n)) / rate;
      return [['Illustrative borrowing amount', money(amount)], ['Monthly surplus used', money(spare)], ['Note', 'Lenders apply buffers and will usually lend less']];
    },
    reverse(v) {
      const owed = v.amount * (1 + v.rate / 1200) ** (v.years * 12), worth = v.value * (1 + v.growth / 100) ** v.years;
      return [['Estimated balance owed', money(owed)], ['Interest added', money(owed - v.amount)], ['Estimated property value', money(worth)], ['Estimated equity left', money(worth - owed)]];
    },
  };

  // Amortisation table: yearly/monthly view, year range, page size, pagination
  const table = document.querySelector('.schedule');
  let pageNo = 1;
  function draw() {
    if (!table) return;
    const f = (k) => table.querySelector(`[data-f=${k}]`).value;
    const lastYear = Math.ceil(monthly.length / 12);
    const from = Math.max(1, +f('from') || 1), to = Math.min(lastYear, +f('to') || lastYear);
    let rows = monthly.map((r, i) => ({ ...r, year: Math.floor(i / 12) + 1, label: `Year ${Math.floor(i / 12) + 1}, month ${(i % 12) + 1}` }));
    if (f('view') === 'year') {
      rows = Object.values(rows.reduce((acc, r) => {
        const y = (acc[r.year] ||= { year: r.year, label: `Year ${r.year}`, principal: 0, interest: 0, balance: 0 });
        y.principal += r.principal; y.interest += r.interest; y.balance = r.balance;
        return acc;
      }, {}));
    }
    rows = rows.filter((r) => r.year >= from && r.year <= to);
    const size = +f('size'), total = Math.max(1, Math.ceil(rows.length / size));
    pageNo = Math.min(Math.max(1, pageNo), total);
    table.querySelector('tbody').innerHTML = rows.slice((pageNo - 1) * size, pageNo * size)
      .map((r) => `<tr><td>${r.label}</td><td>${money(r.principal + r.interest)}</td><td>${money(r.principal)}</td><td>${money(r.interest)}</td><td>${money(r.balance)}</td></tr>`).join('')
      || '<tr><td colspan="5">No rows in that year range.</td></tr>';
    table.querySelector('.pager span').textContent = `Page ${pageNo} of ${total}`;
    table.querySelector('[data-page="-1"]').disabled = pageNo === 1;
    table.querySelector('[data-page="1"]').disabled = pageNo === total;
  }
  if (table) {
    table.querySelectorAll('[data-f]').forEach((c) => c.addEventListener('input', () => { pageNo = 1; draw(); }));
    table.querySelectorAll('[data-page]').forEach((b) => b.addEventListener('click', () => { pageNo += +b.dataset.page; draw(); }));
  }

  function calculate(announce) {
    const values = {}, errors = [];
    for (const el of form.querySelectorAll('input, select')) {
      const value = +el.value, label = el.closest('label').firstChild.textContent;
      const bad = el.value === '' || Number.isNaN(value) || (el.min !== '' && value < +el.min) || (el.max !== '' && value > +el.max);
      el.setAttribute('aria-invalid', bad);
      if (bad) errors.push(`${label}: enter a number from ${(+el.min).toLocaleString()} to ${(+el.max).toLocaleString()}.`);
      values[el.name] = value;
    }
    if (errors.length) { errors.forEach((m) => window.toast(m, 'error')); return; }
    const render = () => {
      const result = calculators[box.dataset.calc](values);
      out.innerHTML = typeof result === 'string' ? `<p>${result}</p>`
        : `<dl>${result.map(([k, val]) => `<div><dt>${k}</dt><dd${k === 'Note' ? ' style="font-size:14px"' : ''}>${val}</dd></div>`).join('')}</dl><p>Estimate only. Not a quote or loan approval.</p>`;
      pageNo = 1; draw();
      button.disabled = false; button.removeAttribute('aria-busy');
      if (announce) window.toast('Estimate updated.');
    };
    if (!announce) return render();
    button.disabled = true; button.setAttribute('aria-busy', 'true');
    out.innerHTML = '<div class="skeleton"></div>';
    setTimeout(render, 300);
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); calculate(true); });
  // main.js has run already (both deferred, in order)
  calculate(false);
})();
