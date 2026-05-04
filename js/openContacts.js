export function openContacts() {
  const wrap = document.querySelectorAll('.table__td-wrap');

  wrap.forEach(el => {
    const tooltips = el.querySelectorAll('.tooltip');

    if (tooltips.length > 5) {
      tooltips.forEach(tooltip => {
        tooltip.classList.add('tooltip--hidden');
      });

      const $btnCount = document.createElement('button');
      $btnCount.classList.add('tooltip-add');
      $btnCount.classList.add('btn-reset');
      const count = tooltips.length - 4;
      $btnCount.textContent = `+${count}`;
      el.append($btnCount);

      $btnCount.addEventListener('click', () => {
        tooltips.forEach(tooltip => {
          tooltip.classList.remove('tooltip--hidden');
        });

        $btnCount.classList.add('tooltip-add--remove');
      });
    }

  });
}