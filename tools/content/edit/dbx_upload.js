const { chromium } = require('playwright');
const S='/tmp/claude-0/-home-user/9d17bf71-6700-5123-88eb-a4017c56a468/scratchpad/';
(async () => {
  const file = process.argv[2], email = process.argv[3] || '';
  const b = await chromium.launch();
  const p = await b.newPage({viewport:{width:1280,height:900}});
  await p.goto('https://www.dropbox.com/request/dpn56eyb09jpj7xg5vc5', {waitUntil:'networkidle', timeout:60000});
  try { await p.click('text=Decline', {timeout:5000}); } catch(e) {}
  await p.click('button[aria-label="Choose files"]');
  const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('text=Files from computer')]);
  await fc.setFiles(file);
  await p.fill('input[name=name]', 'Claude Editor');
  if (email) await p.fill('input[name=email]', email);
  await p.click('button:has-text("Upload")');
  await p.waitForTimeout(Number(process.argv[4]||90)*1000);
  console.log((await p.innerText('body')).slice(0,300).replace(/\n/g,' | '));
  await p.screenshot({path:S+'dbxup.png'});
  await b.close();
})();
