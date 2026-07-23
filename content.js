async function init()
{

	let timer = null;
	let spaceheld = false;

	const {step:STEP=0.3}=await browser.storage.local.get("STEP")
	//using renaming , destructuring and default value in the { step:STEP=0.3 } thing


	document.addEventListener("keydown",(event)=>{

		const tag = event.target.tagName;
		if (tag === "INPUT" || tag === "TEXTAREA" || event.target.isContentEditable) {
			return;
		}

		const videoElement=document.querySelector("video");
		if(!videoElement) return;

		if(event.key.toLowerCase() === 'l'){
			videoElement.playbackRate+=STEP;
		}

		if(event.key.toLowerCase() === 'h'){
			videoElement.playbackRate=Math.max(videoElement.playbackRate-STEP,1);
		}

		if(event.code === "Space" && !event.repeat){//event.repeat is true, if this event is repeated(key is held down)
			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();
			//disables the default behaviour or the space key

			timer = setTimeout(()=>{
				spaceheld = true;
				videoElement.playbackRate = 2;
			},200);

		}
		if(event.code === "Space" && event.repeat){// so that when its on repeat, it doesnt reach udemy's event lister and pause the video, instead this block prevents the default behaviour
			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();
			//disables the default behaviour or the space key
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
