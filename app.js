const $=id=>document.getElementById(id);
function tick(){let d=new Date();$('clock').textContent=d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});$('statusTime').textContent=$('clock').textContent;$('date').textContent=d.toLocaleDateString([], {weekday:'long',month:'long',day:'numeric'});}
tick();setInterval(tick,10000);
function openApp(name){$('home').classList.add('hidden');$('appView').classList.remove('hidden');$('appTitle').textContent=name;
let data={
Settings:'<h2>Settings</h2><p>◉ &nbsp; Airplane Mode</p><p>◉ &nbsp; Wi-Fi</p><p>ᛒ &nbsp; Bluetooth</p><p>◐ &nbsp; Display & Brightness</p><p>▣ &nbsp; Wallpaper</p><p>♙ &nbsp; Privacy & Security</p><p>ⓘ &nbsp; About</p>',
Weather:'<h2>Weather</h2><h1>☀  27°</h1><p>Partly sunny</p><p>Weather preview only. Live weather is not connected.</p>',
Calendar:'<h2>Calendar</h2><h1>18</h1><p>Today</p><p>No events scheduled</p>',
Photos:'<h2>Photos</h2><p>Your photo library is not connected to this simulator.</p>',
Notes:'<h2>Notes</h2><p>Welcome to your glass notes.</p><textarea placeholder="Write a note..." style="width:100%;height:180px;border:0;border-radius:14px;padding:12px;background:#ffffffaa"></textarea>',
Clock:'<h2>Clock</h2><h1>'+new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})+'</h1><p>World Clock · Alarm · Stopwatch · Timer</p>',
Music:'<h2>Music</h2><p>♫ &nbsp; Nothing playing</p><p>Media playback is not connected.</p>',
Messages:'<h2>Messages</h2><p>Messages preview</p><p>No conversations in this simulator.</p>',
Phone:'<h2>Phone</h2><p>Dial pad preview</p><p>This simulator cannot place calls.</p>',
Browser:'<h2>Browser</h2><p>Browser preview only. Open your Android browser for real web access.</p>',
Search:'<h2>Search</h2><input placeholder="Search" style="width:100%;padding:14px;border:0;border-radius:14px;background:#ffffffaa">'
};$('appContent').innerHTML=data[name]||'<h2>'+name+'</h2><p>Preview app</p>';}
function closeApp(){$('appView').classList.add('hidden');$('home').classList.remove('hidden');}
function closeControl(){$('control').classList.add('hidden');}
let startY=0;document.addEventListener('touchstart',e=>{startY=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{let dy=e.changedTouches[0].clientY-startY;if(startY<55&&dy>80){$('control').classList.remove('hidden')}else if(dy < -80){closeControl()}},{passive:true});
