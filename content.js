async function init()
{

	let timer = null;
	let spaceheld = false;

	let {
		FORWARD_STEP = 0.3,
		BACKWARD_STEP = 0.3,
		HOLD_SPEED = 2.0
	} = await browser.storage.local.get([
		"FORWARD_STEP",
		"BACKWARD_STEP",
		"HOLD_SPEED"
	]);
	//using renaming , destructuring and default value in the { step:STEP=0.3 } thing

	browser.storage.onChanged.addListener((changes, area) => {
		if (area !== "local") return;

		if (changes.FORWARD_STEP)
			FORWARD_STEP = changes.FORWARD_STEP.newValue;

		if (changes.BACKWARD_STEP)
			BACKWARD_STEP = changes.BACKWARD_STEP.newValue;

		if (changes.HOLD_SPEED)
			HOLD_SPEED = changes.HOLD_SPEED.newValue;
	});

	document.addEventListener("keydown",(event)=>{

		const tag = event.target.tagName;
		if (tag === "INPUT" || tag === "TEXTAREA" || event.target.isContentEditable) {
			return;
		}

		const videoElement=document.querySelector("video");
		if(!videoElement) return;

		if(event.key.toLowerCase() === 'l'){
			videoElement.playbackRate+=FORWARD_STEP;
		}

		if(event.key.toLowerCase() === 'h'){
			videoElement.playbackRate=Math.max(videoElement.playbackRate-BACKWARD_STEP,1);
		}

		if(event.code === "Space" && !event.repeat){//event.repeat is true, if this event is repeated(key is held down)
			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();
			//disables the default behaviour or the space key

			timer = setTimeout(()=>{
				spaceheld = true;
				videoElement.playbackRate = HOLD_SPEED;
			},200);

		}
		if(event.code === "Space" && event.repeat){// so that when its on repeat, it doesnt reach udemy's event lister and pause the video, instead this block prevents the default behaviour
			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();
			//disables the default behaviour or the space key
		}

		if(event.key.toLowerCase() === 'c'){
			videoElement.playbackRate = 0;
		}

	},true)//capture phase instead of bubble phase

	document.addEventListener("keyup",(event)=>{

		const tag = event.target.tagName;
		if (tag === "INPUT" || tag === "TEXTAREA" || event.target.isContentEditable) {
			return;
		}

		const videoElement=document.querySelector("video");
		if(!videoElement) return;

		if(event.code === "Space"){
			clearTimeout(timer);


			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();

			if(spaceheld === true){
				spaceheld = false;
				videoElement.playbackRate=1;
			}else{
				if(videoElement.paused)
					videoElement.play();
				else
					videoElement.pause();
			}
		}

	},true)//capture phase instead of bubble phase
}
init();
