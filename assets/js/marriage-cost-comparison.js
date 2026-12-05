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
  const cnetShortMeetings = comparison.querySelector('#marriage-cost-cnet-short');
  const limitedProfile = comparison.querySelector('#marriage-cost-profile');
  const ongoingHeading = comparison.querySelector('[data-ongoing]');
  const marriedHeading = comparison.querySelector('[data-married]');
  const status = comparison.querySelector('[role="status"]');
  const plans = [...comparison.querySelectorAll('tbody tr')].map(row => ({
    initial: Number(row.dataset.initial),
    monthly: Number(row.dataset.monthly),
    marriageFee: Number(row.dataset.marriageFee),
    earlyMarriageFee: Number(row.dataset.earlyMarriageFee ?? row.dataset.marriageFee),
    earlyMarriageMonths: Number(row.dataset.earlyMarriageMonths ?? 0),
    plan: row.dataset.plan,
    matchFee: Number(row.dataset.matchFee ?? 0),
    profileFee: Number(row.dataset.profileFee ?? 0),
    fioreDiscount: Number(row.dataset.fioreSiteDiscount ?? 0),
    cnetFirstMonth: row.hasAttribute('data-cnet-first-month'),
    terms: row.querySelector('.marriage-cost-terms'),
    ongoing: row.cells[1],
    married: row.cells[2],
  }));
  const yen = new Intl.NumberFormat('ja-JP');
  const meetingInputs = [smartMeetings, limitedMeetings, cnetShortMeetings].filter(Boolean);

  function setStatus(message, error = false) {
    status.toggleAttribute('data-error', error);
    status.textContent = message;
  }

  function showCosts() {
    const months = Number(duration.value);
    if (![3, 4, 5, 6, 12].includes(months)) return;
    for (const input of meetingInputs) {
      if (input.validity.valid) input.removeAttribute('aria-invalid');
      else input.setAttribute('aria-invalid', 'true');
    }
    if (meetingInputs.some(input => !input.validity.valid)) {
      setStatus('件数は0以上の整数で入力してください。前回の試算を表示しています。', true);
      return;
    }
    const meetings = {
      smart: Number(smartMeetings.value),
      limited: Number(limitedMeetings.value),
      'cnet-short': Number(cnetShortMeetings?.value ?? 0),
    };
    const includesFioreDiscount = Boolean(fioreSiteDiscount?.checked);
    const includesCnetDiscount = Boolean(cnetFirstMonth?.checked);
    const results = plans.map(plan => {
      const additional = (meetings[plan.plan] ?? 0) * plan.matchFee + (limitedProfile.checked ? plan.profileFee : 0);
      const firstMonthFree = includesCnetDiscount && plan.cnetFirstMonth;
      const paidMonths = firstMonthFree ? months - 1 : months;
      const fioreDiscount = includesFioreDiscount ? plan.fioreDiscount : 0;
      const initial = plan.initial - fioreDiscount;
      const ongoing = initial + paidMonths * plan.monthly + additional;
      const marriageFee = months <= plan.earlyMarriageMonths ? plan.earlyMarriageFee : plan.marriageFee;
      return { plan, additional, firstMonthFree, paidMonths, fioreDiscount, ongoing, married: ongoing + marriageFee };
    });
    if (results.some(result => !Number.isSafeInteger(result.married))) {
      setStatus('入力された件数では試算できません。前回の試算を表示しています。', true);
      return;
    }
    const hasAdditional = results.some(result => result.additional > 0);
    ongoingHeading.textContent = months + 'か月の活動費';
    marriedHeading.textContent = months + 'か月目に成婚退会';
    for (const { plan, additional, firstMonthFree, paidMonths, fioreDiscount, ongoing, married } of results) {
      const terms = ['月額' + paidMonths + '回'];
      if (fioreDiscount) terms.push('公式サイト割');
      if (firstMonthFree) terms.push('入会月無料');
      if (additional) terms.push('追加' + yen.format(additional) + '円');
      plan.terms.textContent = terms.join('・');
      plan.ongoing.textContent = yen.format(ongoing) + '円';
      plan.married.textContent = yen.format(married) + '円';
    }
    setStatus(months + 'か月の料金を表示しました。' +
      (hasAdditional ? '入力した追加費用を含みます。' : '') +
      (includesFioreDiscount ? 'フィオーレに公式サイト割を反映しています。' : '') +
      (includesCnetDiscount ? 'シーネットは入会月の月額支払額を差し引いています。' : ''));
  }

  showCosts();
  duration.addEventListener('change', showCosts);
  fioreSiteDiscount?.addEventListener('change', showCosts);
  cnetFirstMonth?.addEventListener('change', showCosts);
  extras.addEventListener('input', showCosts);
  control.hidden = false;
  extras.hidden = false;
})();
