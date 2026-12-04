(() => {
  const comparison = document.getElementById('marriage-cost-comparison');
  if (!comparison) return;

  const control = comparison.querySelector('.marriage-cost-control');
  const duration = comparison.querySelector('#marriage-cost-months');
  const ongoingHeading = comparison.querySelector('[data-ongoing]');
  const marriedHeading = comparison.querySelector('[data-married]');
  const status = comparison.querySelector('[role="status"]');
  const plans = [...comparison.querySelectorAll('tbody tr')].map(row => ({
    initial: Number(row.dataset.initial),
    monthly: Number(row.dataset.monthly),
    marriageFee: Number(row.dataset.marriageFee),
    ongoing: row.cells[1],
    married: row.cells[2],
  }));
  const yen = new Intl.NumberFormat('ja-JP');

  function showCosts() {
    const months = Number(duration.value);
    if (![3, 6, 12].includes(months)) return;
    ongoingHeading.textContent = '初期費用＋月会費' + months + '回';
    marriedHeading.textContent = months + 'か月目に成婚退会';
    for (const plan of plans) {
      const ongoingTotal = plan.initial + months * plan.monthly;
      plan.ongoing.textContent = yen.format(ongoingTotal) + '円';
      plan.married.textContent = yen.format(ongoingTotal + plan.marriageFee) + '円';
    }
    status.textContent = months + 'か月の料金を表示しました。';
  }

  showCosts();
  duration.addEventListener('change', showCosts);
  control.hidden = false;
})();
