/* AZ Appverse — public GitHub release catalogue.
   Verified fallback links work even if GitHub's public API is unavailable.
   Public release metadata is refreshed in the browser, cached for five minutes. */
(function () {
  'use strict';

  const OWNER = 'Mhd-Azeem';
  const FIVE_MINUTES = 5 * 60 * 1000;
  const CACHE_KEY = 'az-appverse-public-releases-v6';
  const fallback = (repo, tag, date, isPreview, assetNames) => ({
    tag: tag,
    date: date,
    prerelease: isPreview,
    releaseUrl: 'https://github.com/' + OWNER + '/' + repo + '/releases/tag/' + encodeURIComponent(tag),
    assets: assetNames.map(function (name) {
      return { name: name, url: 'https://github.com/' + OWNER + '/' + repo + '/releases/download/' + encodeURIComponent(tag) + '/' + encodeURIComponent(name) };
    })
  });

  const apps = [
    {
      id: 'remote', name: 'AZ Remote Connect', repo: 'AZ-RemoteConnect', tone: 'blue',
      symbol: 'RC', icon: './icons/az-remote-connect.jpg', label: 'CONNECTIVITY', category: 'Remote access', filters: ['android', 'windows', 'tools'],
      short: 'Remote access that makes your devices feel closer, wherever you are.',
      description: 'An evolving remote connectivity app for viewing and controlling a Windows computer from an Android phone, with multi-platform builds.',
      features: ['Remote screen viewing', 'Android controller', 'Windows host', 'Touchpad control'],
      comingSoon: true
    },
    {
      id: 'music', name: 'AzMusic', repo: 'music-app-azeem', tone: 'purple',
      symbol: '♫', icon: './icons/azmusic.svg', label: 'AUDIO', category: 'Music player', filters: ['android', 'tools'],
      short: 'A personal music world, designed around the songs you love.',
      description: 'A music listening experience focused on discovery, artists, playlists and an expressive player interface.',
      features: ['Music discovery', 'Artists and playlists', 'Personal listening', 'Android player'],
    },
    {
      id: 'attendance', name: 'ZCM School Attendance', repo: 'School-Attendance', tone: 'cyan',
      symbol: 'SA', icon: './icons/school-attendance.svg', label: 'EDUCATION', category: 'School management', filters: ['android', 'education', 'tools'],
      short: 'Make school attendance faster, clearer, and easier to manage.',
      description: 'A digital attendance system with an Android app, reporting workflows and school administration features.',
      features: ['Attendance tracking', 'Reporting', 'School workflow', 'Signed Android build'],
    },
    {
      id: 'universal-attendance', name: 'Universal School Attendance', repo: 'iOS-team-maestro', tone: 'cyan',
      symbol: 'UA', icon: './icons/universal-attendance.svg', label: 'EDUCATION', category: 'Multi-school management', filters: ['android', 'education', 'tools'],
      short: 'Attendance management designed for multiple schools in one platform.',
      description: 'An evolving universal school attendance platform with multi-school support, reports, offline workflows and role-based administration.',
      features: ['Multi-school support', 'Attendance reports', 'Offline workflows', 'Role-based management'],
      comingSoon: true
    },
    {
      id: 'car-akurana', name: 'AZ Car 3D Akurana', repo: 'WebToApp', tone: 'orange',
      symbol: '3D', icon: './icons/az-car-3d.svg', label: 'GAMING', category: 'Driving game', filters: ['android', 'windows', 'games'],
      releaseFilter: 'akurana',
      short: 'Take the wheel in a driving world inspired by Sri Lankan roads.',
      description: 'An experimental open-world driving game project featuring Akurana and both Android and Windows builds.',
      features: ['3D driving', 'Akurana setting', 'Android build', 'Windows build'],
    },
    {
      id: 'car-colombo', name: 'AZ Car 3D Colombo', repo: 'WebToApp', tone: 'orange',
      symbol: '3D', icon: './icons/az-car-3d.svg', label: 'GAMING', category: 'Driving game', filters: ['android', 'windows', 'games'],
      releaseFilter: 'colombo',
      short: 'Explore a Colombo-inspired driving world.',
      description: 'The Colombo edition of AZ Car 3D, listed separately from the Akurana edition.',
      features: ['Colombo setting', '3D driving', 'Android release tracking', 'Windows release tracking']
    },
    {
      id: 'motion', name: 'AZ Motion', repo: 'games', tone: 'purple',
      symbol: 'AM', icon: './icons/az-motion.svg', label: 'CREATIVE', category: 'Motion wallpaper', filters: ['android', 'tools'],
      comingSoon: true,
      short: 'Bring your wallpaper to life with motion and depth.',
      description: 'AZ Motion is an experimental Android wallpaper application. Public downloads are coming soon.',
      features: ['Motion wallpaper', 'Depth effects', 'Android development', 'Coming soon']
    },
    {
      id: 'photo-editor', name: 'AZ Photo Editor', repo: 'Photoeditor', tone: 'cyan',
      symbol: 'PE', icon: './icons/az-photo-editor.svg', label: 'CREATIVE', category: 'Photo editing', filters: ['android', 'tools'],
      short: 'Edit, refine and enhance your photos on Android.',
      description: 'AZ Photo Editor provides Android photo editing tools. The download follows the latest available published APK release.',
      features: ['Photo adjustments', 'Image editing', 'Gallery export', 'Latest APK release']
    },
    {
      id: 'az-utility', name: 'AZ Utility', repo: 'AzUtility', tone: 'blue',
      symbol: 'AU', icon: './icons/az-utility.svg', label: 'UTILITY', category: 'Device toolkit', filters: ['android', 'windows', 'tools'],
      short: 'Three essential utilities in one powerful app.',
      description: 'Offline-first toolkit combining AZ Network Analyzer, AZ Smart File Manager and AZ Device Doctor for Android and Windows.',
      features: ['Network diagnostics', 'Smart file management', 'Device health insights', 'Android and Windows builds']
    },
    {
      id: 'phone-analyzer', name: 'AZ Phone Analyzer', repo: 'WebsiteOfAll', tone: 'cyan',
      symbol: 'PA', icon: './icons/az-phone-analyzer.svg', label: 'UTILITY', category: 'Storage analysis', filters: ['android', 'tools'],
      releaseFilter: 'phone-analyzer',
      short: 'Explore your phone storage, media and duplicate files.',
      description: 'Android phone storage analysis with photo and video organization, duplicate detection and privacy-conscious local scanning.',
      features: ['Storage overview', 'Photo and video analysis', 'Duplicate detection', 'Offline-first scanning']
    },
    {
      id: 'cloak', name: 'AZ Cloak', repo: 'AzCloak', tone: 'teal',
      symbol: 'AC', icon: './icons/az-cloak.svg', label: 'PRIVACY', category: 'Image protection', filters: ['android', 'windows', 'tools'],
      short: 'Offline image protection and consent tools.',
      description: 'Image protection tools for Android and Windows.',
      features: ['Offline processing', 'Image protection', 'Consent tools']
    },
    {
      id: 'jarvis', name: 'Jarvis', repo: 'Jarvis', tone: 'teal',
      symbol: 'J', icon: './icons/jarvis.svg', label: 'UTILITY', category: 'Productivity tool', filters: ['android', 'windows', 'tools'],
      short: 'A cross-device software experiment for smarter everyday workflows.',
      description: 'A personal cross-device productivity assistant currently being prepared for public launch.',
      features: ['Android app', 'Windows app', 'Release updates', 'Cross-platform project'],
      comingSoon: true
    },
  ];


  const CATALOG_KEY = 'appverse-approved-catalog-v1';
  function applyCatalog(payload) {
    if (!payload || payload.schema !== 1 || !Array.isArray(payload.apps) || payload.apps.length > 200) throw new Error('Invalid catalogue');
    const ids = new Set();
    const next = payload.apps.map(function(a) {
      if (!a || !/^[a-z0-9-]+$/.test(a.id) || ids.has(a.id) || !/^[A-Za-z0-9_.-]+$/.test(a.repo) || !['blue','purple','cyan','orange','teal'].includes(a.tone) || !/^\.\/icons\/[\w-]+\.(svg|jpg|jpeg|png|webp)$/i.test(a.icon)) throw new Error('Invalid app');
      ids.add(a.id);
      const out = {};
      ['id','repo','tone','icon','name','symbol','label','category','short','description'].forEach(function(k){if(typeof a[k]!=='string')throw new Error('Invalid field');out[k]=a[k];});
      ['filters','features'].forEach(function(k){if(!Array.isArray(a[k])||!a[k].every(v=>typeof v==='string'))throw new Error('Invalid list');out[k]=a[k];});
      ['comingSoon','private','sourceOnly'].forEach(k=>{out[k]=a[k]===true;});
      if(a.releaseFilter){if(!['phone-analyzer','motion-v062','akurana','colombo','coast'].includes(a.releaseFilter))throw new Error('Invalid release filter');out.releaseFilter=a.releaseFilter;}
      if(Array.isArray(a.screenshots))out.screenshots=a.screenshots.filter(v=>typeof v==='string');
      const old=apps.find(v=>v.id===out.id&&v.repo===out.repo&&v.releaseFilter===out.releaseFilter);
      if(old&&!out.comingSoon&&!out.private&&!out.sourceOnly)out.release=old.release;
      return out;
    });
    const changed=JSON.stringify(apps.map(({release,...a})=>a))!==JSON.stringify(next.map(({release,...a})=>a));
    apps.splice(0,apps.length,...next);
    if(changed){try{localStorage.removeItem(CACHE_KEY);}catch(_){}}
  }
  try { const saved=localStorage.getItem(CATALOG_KEY); if(saved)applyCatalog(JSON.parse(saved)); } catch(_) {}
  async function syncCatalog() {
    try {
      const response=await fetch('./catalog.json',{cache:'no-store'});
      if(!response.ok)throw new Error('Catalogue unavailable');
      const payload=await response.json();
      applyCatalog(payload);
      try{localStorage.setItem(CATALOG_KEY,JSON.stringify(payload));}catch(_){}
      render();
    } catch(_) { /* Keep last validated catalogue or bundled fallback. */ }
  }
  const excludedRepos=new Set(['team-maestro','az-launcher','azfb','azeem-mhd','exam-portal','az-portfolio','aztechnova','customerfb','jiosaavn-api']);
  let discoveryTime=0;
  const releaseData=new Map();
  let discoveredApps=[];
  async function githubPages(url){
    const all=[];for(let page=1;page<=20;page++){const res=await fetch(url+(url.includes('?')?'&':'?')+'per_page=100&page='+page,{headers:{Accept:'application/vnd.github+json'}});if(!res.ok)throw new Error('GitHub '+res.status);const rows=await res.json();if(!Array.isArray(rows))throw new Error('Invalid response');all.push(...rows);if(rows.length<100)return all;}return all;
  }
  async function discoverApps(){
    try{
      const response=await fetch('./discovered.json',{cache:'no-store'});
      if(!response.ok)throw new Error('Snapshot unavailable');
      const data=await response.json();
      if(data.schema!==1||!Array.isArray(data.apps))throw new Error('Invalid snapshot');
      discoveredApps=data.apps.filter(a=>a&&/^auto-[a-z0-9-]+$/.test(a.id)&&/^[\w.-]+$/.test(a.repo)&&!excludedRepos.has(a.repo.toLowerCase())&&a.release&&Array.isArray(a.release.assets)&&a.release.assets.every(f=>githubUrl(f.url)&&platformOf(f)));
    }catch(_){}
    const aliases={
      'auto-ios-team-maestro-com-azeem-maestroattendance':'universal-attendance',
      'auto-jarvis-com-azeem-jarvis':'jarvis','auto-jarvis-jarvis':'jarvis',
      'auto-music-app-azeem-com-wavelength-music':'music',
      'auto-photoeditor-com-photoeditor':'photo-editor',
      'auto-school-attendance-com-azeem-schoolattendance':'attendance',
      'auto-websiteofall-com-az-appverse':'appverse','auto-websiteofall-az-appverse':'appverse',
      'auto-webtoapp-car-akurana':'car-akurana','auto-webtoapp-car-colombo':'car-colombo'
    };
    const merged=new Map();
    for(const a of discoveredApps){
      if(a.icon&&!/^\.\/icons\/real-[a-f0-9]+\.(png|jpg|webp)$/i.test(a.icon))a.icon='';
      const id=aliases[a.id]||a.id;
      let target=merged.get(id);
      if(!target){
        target=apps.find(x=>x.id===id);
        if(!target){target={...a,id,name:id==='appverse'?'AZ Appverse':a.name};apps.push(target);}
        target.release={...a.release,assets:[],history:[]};
        target.comingSoon=false;target.snapshot=true;merged.set(id,target);
      }
      if(a.icon){target.icon=a.icon;target.symbol='';}
      for(const f of a.release.assets){
        const p=platformOf(f);const old=target.release.assets.find(x=>platformOf(x)===p);
        if(!old||new Date(f.date)>new Date(old.date)){if(old)target.release.assets.splice(target.release.assets.indexOf(old),1);target.release.assets.push(f);}
      }
      target.release.history.push(...(a.release.history||[]));
      target.filters=Array.from(new Set([...target.filters,...a.filters]));
      if(new Date(a.release.date)>new Date(target.release.date))target.release.date=a.release.date;
    }
  }
  let syncing=false;
  async function syncAll(){
    if(syncing)return;
    syncing=true;
    try{await syncCatalog();await refreshReleases();await discoverApps();render();}finally{syncing=false;}
  }

  var filter = 'all';
  var search = '';
  var sort = 'featured';
  var lastFocus = null;
  var sourceStatus = 'Checking GitHub releases';
  var grid = document.getElementById('apps-grid');
  var modal = document.getElementById('app-modal');
  var modalContent = document.getElementById('modal-content');
  var modalDialog = modal.querySelector('.modal-dialog');

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c];
    });
  }
  function githubUrl(url) {
    try {
      var u = new URL(url);
      return u.protocol === 'https:' && u.hostname === 'github.com' && u.pathname.toLowerCase().startsWith('/mhd-azeem/') ? u.href : '';
    } catch (_) { return ''; }
  }
  function platformOf(file) {
    var n = (file.name || '').toLowerCase();
    if (n.endsWith('.apk') && !/(?:unsigned|unaligned)/i.test(n)) return 'Android';
    if (n.endsWith('.exe') || n.endsWith('.msi') || n.endsWith('.msix')) return 'Windows';
    if (n.endsWith('.zip') && /windows|win64|win32|x64|x86|desktop/.test(n)) return 'Windows';
    return '';
  }
  function downloadsFor(app) {
    if (app.comingSoon || !app.release || app.private || app.sourceOnly) return [];
    var files = app.release.assets.filter(function (file) { return platformOf(file) && githubUrl(file.url); });
    var platforms = ['Android', 'Windows'];
    return platforms.map(function (platform) {
      var options = files.filter(function (f) { return platformOf(f) === platform; });
      options.sort(function (a, b) {
        var nameA = a.name.toLowerCase();
        var nameB = b.name.toLowerCase();
        var rank = function (name) {
          return (name.includes('full') || name.includes('signed') || name.includes('installable') ? 10 : 0) +
            (name.includes('preview') || name.includes('debug') || name.includes('unsigned') ? -4 : 0) +
            (name.endsWith('.exe') ? 3 : 0);
        };
        return rank(nameB) - rank(nameA);
      });
      return options.length ? { platform: platform, file: options[0] } : null;
    }).filter(Boolean);
  }
  function dateText(date) {
    if (!date || Number.isNaN(new Date(date).getTime())) return 'Date not available';
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function labelFor(app) {
    if (app.comingSoon) return '<span class="release-label coming-soon">Coming soon</span>';
    if (app.private) return '<span class="release-label locked">Private</span>';
    if (app.sourceOnly) return '<span class="release-label locked">Source only</span>';
    if (!app.release) return '<span class="release-label coming-soon">Coming soon</span>';
    return app.release.prerelease ? '<span class="release-label preview">Preview build</span>' : '<span class="release-label">Published</span>';
  }
  function sizeText(n) { return Number.isFinite(n) ? (n / 1000000).toFixed(1) + ' MB' : 'Size unavailable'; }
  function appLink(app) { return '?app=' + encodeURIComponent(app.id); }
  function cardFor(app) {
    var files=downloadsFor(app);
    return '<article class="store-card tone-'+escapeHTML(app.tone)+'"><a class="store-card-link" href="'+appLink(app)+'"><span class="store-icon"><span>'+escapeHTML(app.symbol)+'</span><img class="poster-icon" loading="lazy" src="'+escapeHTML(app.icon||'data:,')+'" alt=""></span><span class="store-card-copy"><strong>'+escapeHTML(app.name)+'</strong><small>'+escapeHTML(app.category)+'</small><small>'+ (files.length ? escapeHTML(files.map(function(d){return d.platform+' · '+sizeText(d.file.size);}).join(' / ')) : 'Coming soon')+'</small></span><span class="store-open">'+(files.length?'View app':'Coming soon')+'</span></a></article>';
  }
  function render() {
    var list = apps.filter(function (app) {
      if (filter === 'soon' && downloadsFor(app).length) return false;
      if (filter !== 'all' && filter !== 'soon' && app.filters.indexOf(filter) < 0) {
        if (filter !== 'android' && filter !== 'windows') return false;
        if (!downloadsFor(app).some(function (d) { return d.platform.toLowerCase() === filter; })) return false;
      }
      var haystack = [app.name, app.short, app.category, app.label, app.description, app.features.join(' ')].join(' ').toLowerCase();
      return !search || haystack.includes(search);
    });
    if (sort === 'az') list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (sort === 'latest') list.sort(function (a, b) {
      return (new Date(b.release && b.release.date || 0).getTime() || 0) - (new Date(a.release && a.release.date || 0).getTime() || 0);
    });
    grid.innerHTML = list.map(cardFor).join('');
    document.getElementById('empty-state').hidden = list.length !== 0;
    document.getElementById('result-count').textContent = 'Showing ' + list.length + ' of ' + apps.length + ' projects';
    document.getElementById('sync-status').textContent = sourceStatus;
    if(document.getElementById('stat-apps')) document.getElementById('stat-apps').textContent = apps.length;
    if(document.getElementById('total-app-count')) document.getElementById('total-app-count').textContent = apps.length;
    if(document.getElementById('panel-count')) document.getElementById('panel-count').textContent = String(apps.length).padStart(3, '0');
    if(document.getElementById('copyright-year')) document.getElementById('copyright-year').textContent = new Date().getFullYear();
    renderPage();
  }
  var detailPage=document.createElement('section');
  detailPage.className='store-detail container'; detailPage.hidden=true;
  var main=document.querySelector('main'); main.after(detailPage);
  detailPage.addEventListener('click',function(e){var a=e.target.closest('.store-screens a');if(!a)return;e.preventDefault();var d=document.createElement('dialog');var img=document.createElement('img');img.src=a.href;img.alt='Application screenshot';img.style.cssText='max-width:85vw;max-height:80vh;object-fit:contain';var b=document.createElement('button');b.textContent='Close';b.onclick=function(){d.close();};d.append(img,b);document.body.append(d);d.addEventListener('close',function(){d.remove();});d.showModal();});
  function renderPage(){
    var app=apps.find(function(a){return a.id===new URLSearchParams(location.search).get('app');});
    main.hidden=!!app; detailPage.hidden=!app;
    if(!app)return;
    document.title=app.name+' | AZ Appverse';
    var files=downloadsFor(app);
    var downloads=files.map(function(d){var f=d.file;return '<div class="store-download"><div><strong>'+escapeHTML(d.platform)+'</strong><p>'+escapeHTML(f.tag)+' · '+sizeText(f.size)+' · '+escapeHTML(dateText(f.date))+'</p><small>'+ (Number.isFinite(f.count)?f.count.toLocaleString()+' downloads of this file':'Download count unavailable')+'</small></div><a class="store-get" href="'+escapeHTML(githubUrl(f.url))+'">Download '+(d.platform==='Android'?'APK':'')+'</a></div>';}).join('');
    var history=app.release&&app.release.history||[];
    var screenshots=(app.screenshots||[]).filter(function(u){return /^\.\/screenshots\/[\w./-]+\.(png|jpg|webp)$/i.test(u);});
    detailPage.innerHTML='<a class="store-back" href="./">← All applications</a><div class="store-detail-head"><span class="store-icon"><span>'+escapeHTML(app.symbol)+'</span><img src="'+escapeHTML(app.icon||'data:,')+'" alt="" onerror="this.hidden=true"></span><div><h1>'+escapeHTML(app.name)+'</h1><p>AZ Appverse · '+escapeHTML(app.category)+'</p></div></div><div class="store-downloads">'+(downloads||'<p class="store-unavailable">Coming soon</p>')+'</div><h2>Screenshots</h2><div class="store-screens">'+(screenshots.map(function(u){return '<a href="'+escapeHTML(u)+'" target="_blank" rel="noopener"><img src="'+escapeHTML(u)+'" alt="Application screenshot"></a>';}).join('')||'<p>Screenshots have not been supplied yet.</p>')+'</div><h2>What’s new</h2>'+ (files.map(function(d){return '<h3>'+escapeHTML(d.platform+' · '+d.file.tag)+'</h3><p class="store-notes">'+escapeHTML(d.file.notes||'No release notes provided.')+'</p>';}).join('')||'<p>No published release notes yet.</p>')+'<h2>About this app</h2><p>'+escapeHTML(app.description)+'</p><ul>'+app.features.map(function(f){return '<li>'+escapeHTML(f)+'</li>';}).join('')+'</ul><h2>Installation</h2><p>Android: download the APK and open it, allowing installation from your browser if prompted. Windows: download the compatible installer or extract the ZIP. Only install software you trust.</p><h2>Previous versions</h2><div class="store-history">'+(history.filter(function(f){return !files.some(function(d){return d.file.url===f.url;});}).slice(0,30).map(function(f){return '<a href="'+escapeHTML(githubUrl(f.url))+'">'+escapeHTML(f.tag+' · '+f.name)+' · '+sizeText(f.size)+'</a>';}).join('')||'<p>No older eligible builds found.</p>')+'</div><h2>Related applications</h2><div class="apps-grid">'+apps.filter(function(a){return a.id!==app.id&&a.filters.some(function(f){return app.filters.includes(f);});}).slice(0,3).map(cardFor).join('')+'</div><p><a href="https://github.com/'+OWNER+'/'+app.repo+'/releases">View release source on GitHub</a></p>';
  }
  function modalHtml(app) {
    var downloads = downloadsFor(app);
    var meta = app.comingSoon ? '<div class="release-box"><div class="release-box-top"><span>Coming soon</span>' + labelFor(app) + '</div><p>Coming soon</p></div>' : app.release ?
      '<div class="release-box"><div class="release-box-top"><span>' + escapeHTML(app.release.tag) + '</span>' + labelFor(app) + '</div><p>Published ' + escapeHTML(dateText(app.release.date)) + ' · Original files on GitHub Releases</p></div>' :
      '<div class="release-box"><div class="release-box-top"><span>' + (app.private ? 'Private repository' : 'Source available') + '</span>' + labelFor(app) + '</div><p>' + (app.private ? 'Public downloads are not available from this private repository.' : 'Coming soon') + '</p></div>';
    var btns = downloads.map(function (d) {
      return '<a href="' + escapeHTML(githubUrl(d.file.url)) + '"><span>↓ ' + escapeHTML(d.platform) +
        '<br><small>' + escapeHTML(d.file.name) + (d.file.tag ? ' · ' + escapeHTML(d.file.tag) : '') + '</small></span><span>↗</span></a>';
    }).join('');
    if (app.portalUrl && /^https:\/\//.test(app.portalUrl)) btns += '<a target="_blank" rel="noopener noreferrer" href="' + escapeHTML(app.portalUrl) + '"><span>🌐 Website</span><span>↗</span></a>';
    var status = app.comingSoon ? '' : app.private ? '<p class="modal-locked">This GitHub repository is private. Visitors need a public release download before this app can be installed from the website.</p>' :
      app.sourceOnly ? '<p class="modal-locked">This project has public source code, but no verified standalone WebToApp download yet.</p>' : '';
    return '<div class="modal-icon"><span>' + escapeHTML(app.symbol) + '</span><img class="modal-icon-img" src="' + escapeHTML(app.icon||'data:,') + '" alt=""></div>' +
      '<span class="modal-eyebrow">' + escapeHTML(app.label) + ' / AZ APPVERSE</span>' +
      '<h2 id="modal-title">' + escapeHTML(app.name) + '</h2>' +
      '<p class="modal-summary">' + escapeHTML(app.description) + '</p>' +
      '<div class="modal-heading">HIGHLIGHTS</div><div class="feature-list">' + app.features.map(function (f) {
        return '<span class="feature-item">' + escapeHTML(f) + '</span>';
      }).join('') + '</div>' + meta + status +
      (btns ? '<div class="modal-heading">AVAILABLE DOWNLOADS</div><div class="modal-downloads">' + btns + '</div>' +
        '<p class="modal-note">' + (app.release.prerelease ? 'This is a preview build and may be unstable. ' : '') +
        'Android APKs require Android installation permission; Windows files must be opened on a compatible PC.</p>' : '') +
      (!app.private && !app.comingSoon ? '<a class="modal-source-link" href="' + escapeHTML(githubUrl('https://github.com/' + OWNER + '/' + app.repo)) +
        '" target="_blank" rel="noopener noreferrer">View project on GitHub <span>↗</span></a>' : '');
  }
  function openModal(id) {
    var app = apps.find(function (item) { return item.id === id; });
    if (!app) return;
    lastFocus = document.activeElement;
    modalContent.innerHTML = modalHtml(app);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalDialog.scrollTop = 0;
    modal.querySelector('.modal-close').focus();
  }
  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  function getCached() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (_) { return null; }
  }
  function setCached(data) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), values: data })); } catch (_) { /* storage unavailable */ }
  }
  function relevantRelease(app, release) {
    if (!release || release.draft || !release.assets || !release.assets.length) return false;
    if (app.releaseFilter === 'phone-analyzer' && !/phone[\\s._-]*analy[sz]er|az[\\s._-]*phone/i.test(release.tag_name + ' ' + release.name + ' ' + release.assets.map(function(a){return a.name;}).join(' '))) return false;
    if (app.releaseFilter === 'motion-v062' && !(/(?:^|[^0-9])0\\.6\\.2(?:[^0-9]|$)/i.test(release.tag_name + ' ' + release.name) && /motion/i.test(release.tag_name + ' ' + release.name + ' ' + release.assets.map(function(a){return a.name;}).join(' ')))) return false;
    if (app.releaseFilter === 'akurana' || app.releaseFilter === 'colombo') {
      if (!new RegExp(app.releaseFilter, 'i').test(release.tag_name + ' ' + release.name + ' ' + release.assets.map(function(a){return a.name;}).join(' '))) return false;
    }
    if (app.releaseFilter === 'coast' && !/coast/i.test(release.tag_name + ' ' + release.name)) return false;
    return release.assets.some(function (asset) { return platformOf({ name: asset.name }); });
  }
  function eligibleAsset(app, asset, release) {
    if (!platformOf(asset) || !githubUrl(asset.browser_download_url) || asset.state !== 'uploaded' || !(asset.size > 0) || /(?:preview|debug|unsigned|unaligned)/i.test(asset.name)) return false;
    if (app.releaseFilter === 'akurana' || app.releaseFilter === 'colombo') return !/webtoapp/i.test(asset.name) && (new RegExp(app.releaseFilter,'i').test(asset.name) || (!/akurana|colombo/i.test(asset.name) && release && new RegExp(app.releaseFilter,'i').test(release.tag_name+' '+release.name) && !new RegExp(app.releaseFilter==='akurana'?'colombo':'akurana','i').test(release.tag_name+' '+release.name)));
    if (app.releaseFilter === 'phone-analyzer') return /phone[\\s._-]*analy[sz]er|az[\\s._-]*phone/i.test(asset.name);
    return true;
  }
  function extractRelease(app, data) {
    if (!Array.isArray(data)) return null;
    var candidates = data.filter(function (release) { return relevantRelease(app, release); });
    // Resolve each platform independently: an APK-only update must not hide a
    // previous Windows build, and vice versa. Prefer stable files for each.
    var selected = ['Android', 'Windows'].map(function (platform) {
      var matching = candidates.filter(function (release) {
        return release.assets.some(function (asset) {
          return platformOf(asset) === platform && eligibleAsset(app, asset, release);
        });
      });
      var stable = matching.filter(function (r) { return !r.prerelease; });
      var pool = stable;
      pool.sort(function (a, b) {
        return new Date(b.published_at || b.created_at || 0).getTime() - new Date(a.published_at || a.created_at || 0).getTime();
      });
      return pool[0] ? { platform: platform, release: pool[0] } : null;
    }).filter(Boolean);
    if (!selected.length) return null;
    var assets = [];
    selected.forEach(function (item) {
      item.release.assets.forEach(function (a) {
        if (platformOf(a) !== item.platform || !eligibleAsset(app, a, item.release)) return;
        assets.push({
          name: a.name,
          url: a.browser_download_url,
          tag: item.release.tag_name,
          size: a.size, count: a.download_count, date: item.release.published_at, notes: item.release.body || '',
          prerelease: !!item.release.prerelease
        });
      });
    });
    selected.sort(function (a, b) {
      return new Date(b.release.published_at || 0).getTime() - new Date(a.release.published_at || 0).getTime();
    });
    var lead = selected[0].release;
    return {
      tag: lead.tag_name,
      date: lead.published_at,
      prerelease: selected.some(function (item) { return item.release.prerelease; }),
      releaseUrl: githubUrl(lead.html_url || ''),
      assets: assets,
      history: candidates.filter(function(r){return !r.prerelease;}).flatMap(function(r){return r.assets.filter(function(a){return eligibleAsset(app,a,r);}).map(function(a){return {name:a.name,url:a.browser_download_url,tag:r.tag_name,size:a.size,date:r.published_at};});})
    };
  }
  async function refreshReleases() {
    var cached = getCached();
    if (cached && cached.values && cached.time) {
      apps.forEach(function (a) { if (!a.comingSoon && !releaseData.has(a.repo) && cached.values[a.id]) a.release = cached.values[a.id]; });
      if (!releaseData.size && Date.now() - cached.time < FIVE_MINUTES) {
        sourceStatus = 'Auto-updated · checks every 5 minutes';
        render();
        return;
      }
    }

    var publicApps = apps.filter(function (a) { return !a.comingSoon && !a.private && !a.sourceOnly; });
    var updated = {};
    var synced = 0;
    await Promise.all(publicApps.map(async function (app) {
      try {
        var response = releaseData.has(app.repo) ? null : await fetch('https://api.github.com/repos/' + OWNER + '/' + app.repo + '/releases?per_page=100', {
          headers: { Accept: 'application/vnd.github+json' },
          signal: AbortSignal.timeout ? AbortSignal.timeout(9000) : undefined
        });
        if (response && !response.ok) throw new Error('GitHub API response ' + response.status);
        var live = extractRelease(app, response ? await response.json() : releaseData.get(app.repo));
        app.release = live; synced++;
      } catch (_) { /* verified published fallback links remain visible */ }
      if (app.release) updated[app.id] = app.release;
    }));
    if (synced) {
      sourceStatus = synced === publicApps.length ? 'Auto-updated from GitHub Releases' : 'Some release checks unavailable';
      setCached(updated);
    } else {
      sourceStatus = 'GitHub check unavailable · cached data only';
    }
    render();
  }

  document.getElementById('app-search').addEventListener('input', function (e) {
    search = e.target.value.trim().toLowerCase();
    render();
  });
  document.getElementById('sort-select').addEventListener('change', function (e) {
    sort = e.target.value;
    render();
  });
  document.getElementById('filter-list').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-filter]');
    if (!btn) return;
    filter = btn.getAttribute('data-filter');
    document.querySelectorAll('[data-filter]').forEach(function (item) {
      var active = item === btn;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    render();
  });
  document.getElementById('reset-filters').addEventListener('click', function () {
    search = '';
    filter = 'all';
    sort = 'featured';
    document.getElementById('app-search').value = '';
    document.getElementById('sort-select').value = 'featured';
    document.querySelectorAll('[data-filter]').forEach(function (item) {
      var active = item.getAttribute('data-filter') === 'all';
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    render();
    document.getElementById('app-search').focus();
  });
  grid.addEventListener('error', function (e) {
    if (e.target.classList.contains('poster-icon')) e.target.classList.add('is-broken');
  }, true);
  modal.addEventListener('error', function (e) {
    if (e.target.classList.contains('modal-icon-img')) e.target.classList.add('is-broken');
  }, true);
  grid.addEventListener('click', function (e) {
    var detail = e.target.closest('[data-details]');
    if (detail) openModal(detail.getAttribute('data-details'));
  });
  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-close-modal]')) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key !== 'Tab') return;
    var interactive = Array.from(modalDialog.querySelectorAll('a[href],button:not([disabled])'));
    if (!interactive.length) return;
    if (e.shiftKey && document.activeElement === interactive[0]) { e.preventDefault(); interactive[interactive.length - 1].focus(); }
    if (!e.shiftKey && document.activeElement === interactive[interactive.length - 1]) { e.preventDefault(); interactive[0].focus(); }
  });
  var soon=document.createElement('button'); soon.type='button'; soon.className='filter-chip'; soon.dataset.filter='soon'; soon.textContent='Coming soon'; soon.setAttribute('aria-pressed','false'); document.getElementById('filter-list').append(soon);
  var category=new URLSearchParams(location.search).get('category');
  if(category){var chip=Array.from(document.querySelectorAll('[data-filter]')).find(function(b){return b.dataset.filter===category;});if(chip)chip.click();}
  render();
  syncAll();
  if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(function(){});
  setInterval(syncAll, FIVE_MINUTES);
  window.addEventListener('online',syncAll);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)syncAll();});
}());
(function(){
let previous="";
window.renderNativeDownload=function(){
const state=window.appverseDownloadState||{status:"idle"};let panel=document.getElementById("native-download-panel");
if(state.status==="idle"){if(panel)panel.remove();document.querySelectorAll(".native-ring").forEach(n=>n.classList.remove("native-ring"));return;}
const percent=state.total>0?Math.min(100,Math.floor(state.bytes*100/state.total)):0;
const mb=n=>(n/1000000).toFixed(2);
const name=decodeURIComponent(state.url.split("/").pop()||"Application");
if(!panel){panel=document.createElement("aside");panel.id="native-download-panel";panel.innerHTML='<div class="native-download-ring"><span></span></div><div class="native-download-copy"><strong></strong><small></small></div><button type="button" aria-label="Cancel download">×</button>';panel.querySelector("button").onclick=()=>window.AppverseDownloads.cancel();document.body.append(panel);}
panel.querySelector("strong").textContent=name;
panel.querySelector("small").textContent=(state.status==="waiting"?"Waiting · ":state.status==="ready"?"Ready · ":"")+ (state.total>0?percent+"% · "+mb(state.bytes)+" of "+mb(state.total)+" MB":mb(state.bytes)+" MB");
panel.querySelector(".native-download-ring").style.setProperty("--progress",percent+"%");
document.querySelectorAll(".native-ring").forEach(n=>n.classList.remove("native-ring"));
const links=Array.from(document.querySelectorAll("a[href]"));const link=links.find(a=>a.href===state.url);if(link){const icon=document.querySelector(".store-detail-head .store-icon");if(icon){icon.classList.add("native-ring");icon.style.setProperty("--progress",percent+"%");const img=icon.querySelector("img");const ring=panel.querySelector(".native-download-ring span");if(img)ring.style.backgroundImage="url("+JSON.stringify(img.src)+")";}}
};
})();