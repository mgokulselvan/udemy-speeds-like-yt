async function init()
{
	console.log("content.js loaded")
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

		if(event.code === "Space" && !event.repeat){

			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();
		}

		if(event.code === "Space" && event.repeat ){//event.repeat is true, if this event is repeated(key is held down)
			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();

			videoElement.playbackRate=2;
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

			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();

			videoElement.playbackRate=1;
		}

	},true)//capture phase instead of bubble phase
}
init();
