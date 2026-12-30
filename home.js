(function () {
  'use strict';
  var tiles = document.querySelectorAll('nav a');
  var selected = 0;
  var storeKey = 'my-apps-last-tile-v1';

  var help = document.getElementById('remote'), tester = document.getElementById('tester');
  var done = document.getElementById('done'), status = document.getElementById('result');
  var indicators = document.querySelectorAll('.keys span');
  var colours = ['Red','Green','Yellow','Blue'];
  function check() {
    for(var j=0;j<indicators.length;j++) indicators[j].classList.remove('seen');
    status.textContent='Waiting for a button…';
    tester.hidden=false;
    done.focus();
  }
  function closeCheck() { tester.hidden=true; pick(selected,true); }
  help.addEventListener('click',check);
  done.addEventListener('click',closeCheck);
  help.addEventListener('focus',function(){tiles[selected].classList.remove('active');});
  function pick(n, focus) {
    selected = (n + tiles.length) % tiles.length;
    for (var j = 0; j < tiles.length; j++) {
      if (j === selected) tiles[j].classList.add('active');
      else tiles[j].classList.remove('active');
    }
    document.body.setAttribute('data-app', tiles[selected].id);
    if (focus && document.activeElement !== tiles[selected]) {
      try { tiles[selected].focus({preventScroll:true}); }
      catch(e) { tiles[selected].focus(); }
      var r = tiles[selected].getBoundingClientRect();
      if (r.bottom > window.innerHeight || r.top < 0) tiles[selected].scrollIntoView({block:'nearest'});
    }
  }

  function restore() {
    var id = '';
    try { id = sessionStorage.getItem(storeKey); } catch(e) {}
    for (var j = 0; j < tiles.length; j++) if (tiles[j].id === id) selected = j;
    pick(selected, true);
    clock();
  }
  function bind(link, index) {
    link.addEventListener('focus', function () { pick(index, false); });
    link.addEventListener('mousemove', function () {
      if (index !== selected) pick(index,true);
    });
    link.addEventListener('click', function () {
      try { sessionStorage.setItem(storeKey, link.id); } catch(e) {}
    });
  }
  for (var i = 0; i < tiles.length; i++) bind(tiles[i],i);
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
    var k = e.key || '', n = e.which || e.keyCode;
    var colour = window.remoteColour(e);
    if (!tester.hidden) {
      if (k==='Tab' || n===9) {e.preventDefault();done.focus();return;}
      if (k==='Escape'||n===8||n===27||n===13||n===461||n===10009||k==='GoBack'||k==='Enter'||k==='Back'||k==='BrowserBack'||k==='Select'||k==='OK'||k==='Return') {
        e.preventDefault(); if(!e.repeat)closeCheck(); return;
      }
      if (colour!==-1) {
        e.preventDefault();
        var alt=(n>=49&&n<=52)||(n>=97&&n<=100)||/^[1-4]$/.test(k);
        if (!alt) indicators[colour].classList.add('seen');
        status.textContent=alt ? 'Number '+(colour+1)+' works as '+colours[colour].toLowerCase()+'.' : colours[colour]+' received.';
      } else if(n) status.textContent='The browser sent key code '+n+'.';
      return;
    }
    if (colour!==-1) {
      e.preventDefault();
      if (!e.repeat) {
        pick(colour,true);tiles[colour].click();
      }
      return;
    }
    if(k==='5'||n===53||n===101){e.preventDefault();if(!e.repeat)check();return;}
    if(k==='6'||n===54||n===102||e.code==='Digit6'||e.code==='Numpad6'){
      var qisas=document.getElementById('qisas');
      if(qisas){e.preventDefault();if(!e.repeat)qisas.click();}
      return;
    }
    var atHelp=document.activeElement===help;
    var portrait=window.innerWidth<=660 || window.innerWidth<window.innerHeight;
    if((n===40||k==='ArrowDown'||k==='Down') && (!portrait || selected===tiles.length-1) && !atHelp){
      e.preventDefault();help.focus();return;
    }
    var prev = k === 'ArrowLeft' || k === 'Left' || k === 'ArrowUp' || k === 'Up' || n === 37 || n === 38;
    var next = k === 'ArrowRight' || k === 'Right' || k === 'ArrowDown' || k === 'Down' || n === 39 || n === 40;
    if (prev || next) {
      e.preventDefault();
      pick(atHelp ? selected : selected + (prev ? -1 : 1), true);
    } else if (n === 13 || n === 32 || k === 'Enter' || k === 'Return' || k === 'OK' || k === 'Select') {
      e.preventDefault();
      if (!e.repeat) (atHelp?help:tiles[selected]).click();
    }
  }, true);

  function clock() {
    var now = new Date();
    var weekdays = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    var months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    document.getElementById('date').textContent = weekdays[now.getDay()] + ', ' + now.getDate() + ' ' + months[now.getMonth()];
    document.getElementById('clock').textContent = ('0'+now.getHours()).slice(-2)+':'+('0'+now.getMinutes()).slice(-2);
  }
  restore();
  window.addEventListener('pageshow',restore);
  window.setInterval(clock,10000);
}());
