/* [Dec 2026] Added to comply with strict browser policies. */
function syncSpeakerIcon() {
	var audio = document.getElementById('youare-audio');
	var micon = document.getElementById('youare-micon');
	if (!audio || !micon) return;

	if (!audio.paused && !audio.muted) {
		micon.src = "media/speaker.png";
	} else {
		micon.src = "media/speakerm.png";
	}
}

function enablePermanentMouseOut() {
	if (!window.onmouseout) {
		window.onmouseout = function () {
			proCreate();
			return null;
		};
	}
}

function isLinkOrIcon(target) {
	while (target && target !== document) {
		if (target.id === 'youare-micon' || target.tagName === 'A') {
			return true;
		}
		target = target.parentNode;
	}
	return false;
}

function toggleMusic(e) {
	if (e && e.stopPropagation) e.stopPropagation();
	var audio = document.getElementById('youare-audio');
	if (!audio) return;

	if (audio.paused) {
		var playPromise = audio.play();
		if (playPromise && playPromise.then) {
			playPromise.then(syncSpeakerIcon).catch(syncSpeakerIcon);
		} else {
			syncSpeakerIcon();
		}
	} else {
		audio.pause();
		audio.currentTime = 0;
		syncSpeakerIcon();
	}

	// Permanently activate onmouseout and launch popups on every icon click
	enablePermanentMouseOut();
	proCreate();
}

function handleGlobalClick(e) {
	e = e || window.event;
	var target = e.target || e.srcElement;

	// If the click was on the mute icon or a link, do nothing
	if (isLinkOrIcon(target)) return;

	// Permanently activate onmouseout on index.html after the first valid click
	enablePermanentMouseOut();

	// Play audio/video if it was paused
	var audio = document.getElementById('youare-audio');
	if (audio && audio.paused) {
		var playPromise = audio.play();
		if (playPromise && playPromise.then) {
			playPromise.then(syncSpeakerIcon).catch(syncSpeakerIcon);
		} else {
			syncSpeakerIcon();
		}
	}

	// Open 5 popup windows immediately on click
	proCreate();
}

document.addEventListener('DOMContentLoaded', function() {
	var micon = document.getElementById('youare-micon');
	var audio = document.getElementById('youare-audio');

	if (micon) {
		micon.src = "media/speakerm.png";
		micon.addEventListener('click', toggleMusic);
	}

	if (audio) {
		audio.addEventListener('play', syncSpeakerIcon);
		audio.addEventListener('pause', syncSpeakerIcon);
		
		// Try to play immediately (works in IE11 and popups)
		var playPromise = audio.play();
		if (playPromise && playPromise.then) {
			playPromise.then(syncSpeakerIcon).catch(syncSpeakerIcon);
		} else {
			syncSpeakerIcon();
		}
	}

	// Trigger the 5 popups and audio when clicking anywhere (except links)
	document.addEventListener('click', handleGlobalClick);
});

// Prevent desynchronized icons when the user navigates back from a link
window.addEventListener('pageshow', function() {
	syncSpeakerIcon();
});
/* [Dec 2026] End part. */

function bookmark() {
	if ((navigator.appName == "Microsoft Internet Explorer") && (parseInt(navigator.appVersion) >= 4)) {
		var url = "lol.html";
		var title = "Idiot!";
		
		window.external.AddFavorite(url, title);
	}
}

var xOff = 5;
var yOff = 5;
var xPos = 400;
var yPos = -100;
var flagRun = 1;
var activePopups = []; // Central list in index.html to monitor all popups

function changeTitle(title) {
	document.title = title;
}

function openWindow(url) {
	var aWindow = window.open(url, "_blank", 'menubar=no, status=no, toolbar=no, resizable=no, width=357, height=330, titlebar=no, alwaysRaised=yes');
	
	if (aWindow) {
		// Walk up the window chain to find the root index.html
		var root = window;
		while (root.opener && !root.opener.closed) {
			root = root.opener;
		}
		
		// Register the popup in index.html's central list regardless of which level created it
		if (root.activePopups) {
			root.activePopups.push(aWindow);
		}
	}
}

function proCreate() {	
	for (var i = 0; i < 5; i++) {
		openWindow('lol.html');
	}
}

function newXlt() {
	xOff = Math.ceil(-6 * Math.random()) * 5 - 10;
	window.focus();
}

function newXrt() {
	xOff = Math.ceil(7 * Math.random())  * 5 - 10;
	window.focus();
}

function newYup() {
	yOff = Math.ceil(-6 * Math.random()) * 5 - 10;
	window.focus();
}

function newYdn() {
	yOff = Math.ceil( 7 * Math.random()) * 5 - 10;
	window.focus();
}

function fOff(){
	flagRun = 0;
}

function playBall() {
    xPos += xOff;
    yPos += yOff;
    
	if (xPos > screen.width - 357) newXlt();    
	if (xPos < 0) newXrt();
    
	if (yPos > screen.height - 330) newYup(); 		
	if (yPos < 0) newYdn();
    
	if (flagRun == 1) {
        window.moveTo(xPos, yPos);
        setTimeout('playBall()', 1);
    }
}

/* [Dec 2026] Better code. */
window.onload = function () {
	flagRun = 1;

	// Force audio/video to play immediately on load
	var audio = document.getElementById('youare-audio');
	if (audio) {
		var playPromise = audio.play();
		if (playPromise && playPromise.then) {
			playPromise.then(syncSpeakerIcon).catch(syncSpeakerIcon);
		} else {
			syncSpeakerIcon();
		}
	}
	
	// Moves both main index.html (in IE11) and popups
	playBall();
	bookmark();
	
	return true;
}

// Only popup windows (lol.html) spawn with onmouseout active from the start
if (window.opener) {
	enablePermanentMouseOut();
}

window.oncontextmenu = function() {
	
	return false;
}

window.onkeydown = function(event) {	
	var keyCode = event ? event.keyCode : window.event.keyCode;
	
	if (keyCode == 17 || keyCode == 18 || keyCode == 46 || keyCode == 115) {	
    	alert("You are an Idiot!");
    	alert("You are an Idiot!");
    	alert("You are an Idiot!");
    	alert("You are an Idiot!");
    	alert("You are an Idiot!"); 
		proCreate();
	}
	
	return null;
}

window.onbeforeunload = function() {
    return "Are you an Idiot?";
};

// Central watcher in index.html: if 1 popup from any level is closed with X, open 5 more
if (!window.opener) {
	setInterval(function() {
		for (var i = activePopups.length - 1; i >= 0; i--) {
			if (activePopups[i].closed) {
				activePopups.splice(i, 1);
				proCreate();
			}
		}
	}, 200);
}
/* [Dec 2026] End of amendments. */
