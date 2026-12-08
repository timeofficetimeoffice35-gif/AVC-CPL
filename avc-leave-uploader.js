// Add Compensatory Balance page: Actual Hours >= 06:00 aur CPL balance < 1
// ho to balance ko 1 set karo, row check karo, phir Post karo.
// Use: GET dabane ke baad (table nazar aane par) browser Console me paste karke Enter.

(() => {
  const MIN_MINUTES = 6 * 60;   // Actual Hours ki hadd (06:00)
  const BALANCE_BELOW = 1;      // CPL balance isse kam ho
  const SET_VALUE = 1;          // balance isse set hoga
  const AUTO_POST = true;       // false = sirf check/update kare, Post khud dabayen
  const ASK_CONFIRM = true;     // Post se pehle confirmation poochhe

  const table = document.getElementById('ctl00_ContentPlaceHolder1_gv_GetEmployees');
  if (!table) return alert('Table nahi mili. Pehle GET dabayen.');

  // Header se "Actual Hours" ka column dhundo
  const headers = [...table.querySelectorAll('tr')[0].children]
    .map(h => h.innerText.trim().toLowerCase());
  const hoursCol = headers.indexOf('actual hours');
  if (hoursCol < 0) return alert('"Actual Hours" column nahi mila.');

  const toMinutes = (txt) => {
    const m = String(txt).trim().match(/^(\d{1,3}):(\d{2})/);
    return m ? (+m[1]) * 60 + (+m[2]) : null;
  };

  const picked = [];
  [...table.querySelectorAll('tr')].slice(1).forEach(row => {
    const input = row.querySelector('input[id$="gv_tb_CPLBalance"]');
    const cb = row.querySelector('input[type="checkbox"]');
    if (!input || !cb) return;

    const mins = toMinutes(row.children[hoursCol]?.innerText);
    const bal = parseFloat(input.value);
    const id = row.children[1]?.innerText.trim();

    if (mins !== null && mins >= MIN_MINUTES && !isNaN(bal) && bal < BALANCE_BELOW) {
      const newBal = SET_VALUE;
      input.value = newBal;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      if (!cb.checked) cb.click();
      picked.push(`${id}: ${row.children[hoursCol].innerText.trim()} | ${bal} -> ${newBal}`);
    }
  });

  console.table(picked);
  if (!picked.length) return alert('Koi row condition par poori nahi utri.');

  if (!AUTO_POST) return alert(`${picked.length} row(s) check ho gayi. Post khud dabayen.`);

  const postBtn = [...document.querySelectorAll('input[type="submit"],input[type="button"],button')]
    .find(b => /^post$/i.test((b.value || b.innerText || '').trim()));
  if (!postBtn) return alert('Post button nahi mila.');

  if (ASK_CONFIRM && !confirm(`${picked.length} row(s) Post karni hain?\n\n` + picked.join('\n'))) return;
  postBtn.click();
})();
