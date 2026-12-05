(() => {
  const comparison = document.getElementById('marriage-cost-comparison');
  if (!comparison) return;

  const control = comparison.querySelector('.marriage-cost-control');
  const duration = comparison.querySelector('#marriage-cost-months');
  const fioreSiteDiscount = comparison.querySelector('#marriage-cost-fiore-site');
  const cnetFirstMonth = comparison.querySelector('#marriage-cost-cnet-first-month');
  const extras = comparison.querySelector('.marriage-cost-extras');
  const smartMeetings = comparison.querySelector('#marriage-cost-smart');
  const limitedMeetings = comparison.querySelector('#marriage-cost-limited');
  const limitedProfile = comparison.querySelector('#marriage-cost-profile');
  const ongoingHeading = comparison.querySelector('[data-ongoing]');
  const marriedHeading = comparison.querySelector('[data-married]');
  const status = comparison.querySelector('[role="status"]');
  const plans = [...comparison.querySelectorAll('tbody tr')].map(row => ({
    initial: Number(row.dataset.initial),
    monthly: Number(row.dataset.monthly),
    marriageFee: Number(row.dataset.marriageFee),
    plan: row.dataset.plan,
    matchFee: Number(row.dataset.matchFee ?? 0),
    profileFee: Number(row.dataset.profileFee ?? 0),
    fioreDiscount: Number(row.dataset.fioreSiteDiscount ?? 0),
    cnetFirstMonth: row.hasAttribute('data-cnet-first-month'),
    ongoing: row.cells[1],
    married: row.cells[2],
  }));
  const yen = new Intl.NumberFormat('ja-JP');

  function showCosts() {
    const months = Number(duration.value);
    if (![3, 6, 12].includes(months)) return;
    if (!smartMeetings.validity.valid || !limitedMeetings.validity.valid) {
      status.textContent = '件数は0以上の整数で入力してください。前回の試算を表示しています。';
      return;
    }
    const meetings = { smart: Number(smartMeetings.value), limited: Number(limitedMeetings.value) };
    const includesFioreDiscount = Boolean(fioreSiteDiscount?.checked);
    const includesCnetDiscount = Boolean(cnetFirstMonth?.checked);
    const results = plans.map(plan => {
      const additional = (meetings[plan.plan] ?? 0) * plan.matchFee + (limitedProfile.checked ? plan.profileFee : 0);
      const paidMonths = includesCnetDiscount && plan.cnetFirstMonth ? months - 1 : months;
      const initial = plan.initial - (includesFioreDiscount ? plan.fioreDiscount : 0);
      const ongoing = initial + paidMonths * plan.monthly + additional;
      return { plan, additional, ongoing, married: ongoing + plan.marriageFee };
    });
    if (results.some(result => !Number.isSafeInteger(result.married))) {
      status.textContent = '入力された件数では試算できません。前回の試算を表示しています。';
      return;
    }
    const hasAdditional = results.some(result => result.additional > 0);
    ongoingHeading.textContent = hasAdditional ? months + 'か月の支払額（追加費用込み）'
      : includesFioreDiscount || includesCnetDiscount ? months + 'か月の支払額' : '初期費用＋月会費' + months + '回';
    marriedHeading.textContent = months + 'か月目に成婚退会';
    for (const { plan, ongoing, married } of results) {
      plan.ongoing.textContent = yen.format(ongoing) + '円';
      plan.married.textContent = yen.format(married) + '円';
    }
    status.textContent = months + 'か月の料金を表示しました。' +
      (hasAdditional ? 'フィオーレに選んだ追加費用を含みます。' : '') +
      (includesFioreDiscount ? 'フィオーレに公式サイト割を反映しています。' : '') +
      (includesCnetDiscount ? 'シーネットは入会月の月額支払額を差し引いています。' : '');
  }

  showCosts();
  duration.addEventListener('change', showCosts);
  fioreSiteDiscount?.addEventListener('change', showCosts);
  cnetFirstMonth?.addEventListener('change', showCosts);
  extras.addEventListener('input', showCosts);
  control.hidden = false;
  extras.hidden = false;
})();
