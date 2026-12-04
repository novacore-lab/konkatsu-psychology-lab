(() => {
  const note = document.getElementById('cnet-booking-note');
  if (!note) return;

  const dates = [...note.querySelectorAll('[data-cnet-time]')];
  const zoom = note.querySelector('#cnet-note-zoom');
  const result = note.querySelector('#cnet-note-result');
  const output = note.querySelector('#cnet-note-text');
  const status = note.querySelector('#cnet-note-status');

  function formatDate(value) {
    const timestamp = new Date(value + ':00+09:00');
    if (!Number.isFinite(timestamp.getTime()) || timestamp.getTime() <= Date.now()) return '';
    const [date, time] = value.split('T');
    const [year, month, day] = date.split('-').map(Number);
    return `${year}年${month}月${day}日 ${time}`;
  }

  function updateNote() {
    result.hidden = true;
    output.value = '';
    status.textContent = '';
    if (dates.some(input => !input.value)) return;

    const choices = dates.map(input => formatDate(input.value));
    if (choices.some(choice => !choice)) {
      status.textContent = 'これからの日時を3つ選んでください。';
      return;
    }
    if (new Set(choices).size !== choices.length) {
      status.textContent = '同じ日時が入っています。別の日時を選んでください。';
      return;
    }
    output.value = [
      zoom.checked ? 'Zoomでの無料相談を希望します。' : '来店での無料相談を希望します。',
      'つぎの日時で相談できますか。',
      ...choices.map((choice, index) => `第${index + 1}希望　${choice}`),
      'よろしくお願いいたします。',
    ].join('\n');
    result.hidden = false;
  }

  note.addEventListener('input', updateNote);
  note.querySelector('#cnet-note-copy').addEventListener('click', async () => {
    if (!output.value) return;
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = 'コピーしました。予約フォームの「ご予約希望日時」に貼り付けてください。';
    } catch {
      output.focus();
      output.select();
      status.textContent = '文面を選択しました。端末のコピー操作でコピーしてください。';
    }
  });
  function openZoomNote() {
    if (location.hash !== '#cnet-zoom-request') return;
    zoom.checked = true;
    note.open = true;
    updateNote();
  }

  note.hidden = false;
  window.addEventListener('hashchange', openZoomNote);
  openZoomNote();
})();
