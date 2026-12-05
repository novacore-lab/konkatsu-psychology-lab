(() => {
  const note = document.getElementById('cnet-booking-note');
  if (!note) return;

  const dates = [...note.querySelectorAll('[data-cnet-time]')];
  const zoom = note.querySelector('#cnet-note-zoom');
  const result = note.querySelector('#cnet-note-result');
  const output = note.querySelector('#cnet-note-text');
  const hoursNotice = note.querySelector('#cnet-note-hours');
  const copy = note.querySelector('#cnet-note-copy');
  const next = note.querySelector('.cnet-note-next');
  const status = note.querySelector('#cnet-note-status');
  const minute = 60_000;
  const japanOffset = 9 * 60 * minute;

  function setDateMinimum(now) {
    const nextMinute = Math.floor(now / minute) * minute + minute;
    const minimum = new Date(nextMinute + japanOffset).toISOString().slice(0, 16);
    dates.forEach(input => { input.min = minimum; });
  }

  function formatDate(value, now) {
    const timestamp = Date.parse(value + '+09:00');
    if (!Number.isFinite(timestamp) || timestamp <= now) return '';
    const [date, time] = value.split('T');
    const [year, month, day] = date.split('-').map(Number);
    return `${year}年${month}月${day}日 ${time}`;
  }

  function updateNote() {
    const now = Date.now();
    setDateMinimum(now);
    const choices = dates.map(input => formatDate(input.value, now));
    const invalid = dates.some((input, index) => input.value && (!choices[index] || !input.validity.valid));
    const complete = choices.every(Boolean);
    const duplicate = complete && new Set(choices).size !== choices.length;
    const ready = complete && !invalid && !duplicate;
    const outsideHours = ready && dates.some(input => {
      const time = input.value.split('T')[1];
      return time < '10:00' || time > '22:00';
    });
    output.value = ready ? [
      zoom.checked ? 'Zoomでの無料相談を希望します。' : '来店での無料相談を希望します。',
      'つぎの日時で相談できますか。',
      ...choices.map((choice, index) => `第${index + 1}希望　${choice}`),
      ...(outsideHours ? ['営業時間外の候補も含みます。ご対応可能な日時をお知らせください。'] : []),
      'よろしくお願いいたします。',
    ].join('\n') : '';
    result.hidden = !output.value;
    if (hoursNotice) hoursNotice.hidden = !outsideHours;
    status.textContent = '';
    if (invalid) status.textContent = 'これからの日時を3つ選んでください。';
    else if (duplicate) status.textContent = '同じ日時が入っています。別の日時を選んでください。';
  }

  note.addEventListener('input', updateNote);
  note.addEventListener('focusin', event => {
    if (dates.includes(event.target)) setDateMinimum(Date.now());
  });
  next.addEventListener('click', event => {
    updateNote();
    if (output.value) return;
    event.preventDefault();
    dates.find(input => !input.validity.valid)?.focus();
  });
  copy.addEventListener('click', async () => {
    updateNote();
    const text = output.value;
    if (!text) {
      dates.find(input => !input.validity.valid)?.focus();
      return;
    }
    copy.disabled = true;
    status.textContent = '文面をコピーしています。';
    try {
      await navigator.clipboard.writeText(text);
      updateNote();
      if (text !== output.value) {
        status.textContent = [status.textContent, '変更前の文面がコピーされました。入力を確認し、最新の文面をコピーし直してください。'].filter(Boolean).join(' ');
        return;
      }
      status.textContent = 'コピーしました。予約フォームの「ご予約希望日時」に貼り付けてください。';
    } catch {
      updateNote();
      if (text !== output.value) return;
      output.focus();
      output.select();
      status.textContent = '文面を選択しました。端末のコピー操作でコピーしてください。';
    } finally {
      copy.disabled = false;
    }
  });
  function openZoomNote() {
    if (location.hash !== '#cnet-zoom-request') return;
    zoom.checked = true;
    note.open = true;
    updateNote();
  }

  note.hidden = false;
  updateNote();
  window.addEventListener('hashchange', openZoomNote);
  openZoomNote();
})();
