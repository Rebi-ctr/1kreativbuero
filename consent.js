(() => {
  const key = 'kb_statistics';
  const id = 'G-DJLJV97510';
  const read = () => document.cookie.split('; ').find(item => item.startsWith(key + '='))?.split('=')[1];
  let active = false;
  function enable() {
    if (active) return;
    active = true;
    window['ga-disable-' + id] = false;
    window.dataLayer ||= [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: 15552000, cookie_update: false, cookie_domain: 'none',
      page_location: location.origin + location.pathname,
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function disable() {
    window['ga-disable-' + id] = true;
    for (const pair of document.cookie.split('; ')) {
      const name = pair.split('=')[0];
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; Domain=1kreativbuero.ch']) {
        document.cookie = name + '=; Max-Age=0; Path=/' + domain;
      }
    }
  }
  document.addEventListener('DOMContentLoaded', () => {
    const settings = document.querySelector('[data-cookies]');
    if (!settings) return;
    const panel = document.createElement('aside');
    panel.className = 'cookie-panel';
    panel.setAttribute('aria-labelledby', 'cookie-title');
    panel.innerHTML = `<h2 id="cookie-title">Auch wir mögen Cookies.</h2>
      <p>Mit deiner Zustimmung nutzen wir Google Analytics, um zu verstehen, wie unsere Website genutzt wird. Deine Wahl kannst du im Footer ändern. <a href="${siteNavigation.legal('datenschutz')}">Datenschutz</a></p>
      <div><button type="button" value="no">Nur notwendige</button><button type="button" value="yes">Alle akzeptieren</button></div>`;
    document.body.append(panel);
    settings.hidden = false;
    settings.onclick = () => {
      panel.hidden = false;
      panel.querySelector('button').focus();
    };
    panel.onclick = event => {
      if (!event.target.matches('button')) return;
      const choice = event.target.value;
      document.cookie = key + '=' + choice + '; Max-Age=15552000; Path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
      panel.hidden = true;
      if (choice === 'yes') enable();
      else disable();
      if (choice === 'no' && active) location.reload();
    };
    function sync() {
      const choice = read();
      panel.hidden = choice === 'yes' || choice === 'no';
      if (choice === 'yes') enable();
      else {
        disable();
        if (active) location.reload();
      }
    }
    sync();
    window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
  });
})();
