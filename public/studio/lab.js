for (const lab of document.querySelectorAll('[data-queue]')) {
  let owner = '';
  const out = lab.querySelector('output');
  lab.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const name = button.dataset.worker;
    if (!name) { owner = ''; out.textContent = 'Queued · Waiting for a worker'; return; }
    if (!owner) { owner = name; out.textContent = name + ' claimed the job. Try the other worker.'; return; }
    out.textContent = name + ' request skipped. ' + owner + ' owns the job. One run started in this simulation.';
  });
}
for (const lab of document.querySelectorAll('[data-timing]')) {
  const slider = lab.querySelector('input');
  const render = () => {
    const delay = Number(slider.value);
    const road = lab.querySelector('[aria-pressed=true]').dataset.mode === 'episode';
    lab.querySelector('output').textContent = delay.toFixed(1)+' s load · '+(delay <= .5 ? 'No bumper' : (delay-.5).toFixed(1)+' s of '+(road ? 'road' : 'quiet cover'));
  };
  for (const option of lab.querySelectorAll('button')) option.onclick = () => {
    for (const b of lab.querySelectorAll('button')) b.setAttribute('aria-pressed',String(b === option));
    render();
  };
  slider.oninput = render;
  render();
}