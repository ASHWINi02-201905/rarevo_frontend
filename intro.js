/* Intro splash screen */
(function(){var d=document.getElementById("intro"),v=document.getElementById("iv"),x=0;function end(){if(x)return;x=1;d.style.opacity=0;setTimeout(function(){d.remove()},950)}v.addEventListener("ended",end);v.addEventListener("error",end);document.getElementById("isk").onclick=end;var p=v.play();if(p&&p.catch)p.catch(end);setTimeout(end,30000)})()
