/* A route belongs to a child. Difficulty, voice, hints and retries never move it. */
(function(root){
'use strict';
var spots={
  island:['Bubble Bay','Baie des bulles','خَلِيجُ الْفُقَاعَاتِ'],
  reef:['Sunset Beach','Plage du couchant','شَاطِئُ الْغُرُوبِ'],
  forest:['Firefly Forest','Forêt des lucioles','غَابَةُ الْيَرَاعَاتِ'],
  garden:['Waterfall Garden','Jardin des cascades','حَدِيقَةُ الشَّلَّالَاتِ'],
  bridge:['Sky Bridge','Pont du ciel','جِسْرُ السَّمَاءِ'],
  portal:['The Golden Door','La porte dorée','الْبَابُ الذَّهَبِيُّ'],
  cave:['Crystal Cave','Grotte de cristal','كَهْفُ الْبَلُّورِ'],
  peak:['Snowy Peak','Pic enneigé','الْقِمَّةُ الثَّلْجِيَّةُ'],
  lagoon:['Coral Palace','Palais du corail','قَصْرُ الْمَرْجَانِ']
};
var routes={
  nest:['garden','forest','portal','forest'],
  rescue:['reef','bridge','cave','portal'],
  steps:['forest','garden','bridge','island'],
  bay:['island','bridge','reef','lagoon'],
  forest:['forest','portal','cave','garden'],
  peak:['peak','cave','bridge','portal'],
  garden:['garden','forest','bridge','reef'],
  cave:['cave','lagoon','portal','peak'],
  reef:['reef','lagoon','island','bridge']
};
var items={nest:'leaf',rescue:'plank',steps:'berry',bay:'shell',forest:'firefly',peak:'snowflake',garden:'leaf',cave:'crystal',reef:'fish'};
var stops=[3,6,9,12,18,27];
function known(a){return a && a.found && a.found.indexOf(a.pet)!==-1}
function stage(n){for(var i=0;i<stops.length;i++)if(n<stops[i])return i;return stops.length}
function route(a){
 var key=a.n<3?(a.young?'nest':'rescue'):a.n<6?'steps':routes[a.place]&&a.place!=='rescue'&&a.place!=='nest'?a.place:'bay';
 var count=(a.trips||{})[key]||0, path=routes[key].slice(),step=a.n<6?a.n%3:a.turn%3;
 // The chosen place remains the starting point. Vary the next three stops on return trips.
 for(var i=0;i<count%3;i++)path.push(path.splice(1,1)[0]);
 if(count%6>=3)path=[path[0],path[2],path[1],path[3]];
 return {key:key,path:path,step:step,icon:items[key]};
}
function progress(a,r){
 if(a.n>=6 && r.step===2){
  var trips=a.trips||(a.trips={});trips[r.key]=(trips[r.key]||0)+1;
 }
}
function propose(a,places,total){
 var min=Infinity,index=0;
 for(var i=0;i<total;i++){
  var cost=((a.trips||{})[places[i]]||0)*10+(places[i]===a.place?2:0);
  if(cost<min){index=i;min=cost}
 }
 return index
}
root.Trail={spots:spots,stops:stops,known:known,stage:stage,route:route,progress:progress,propose:propose,items:items};
}(window));
