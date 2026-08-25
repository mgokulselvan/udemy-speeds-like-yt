
async function init()
{
	const speedOverlay = document.createElement("div");

	speedOverlay.id = "speed-overlay";

	Object.assign(speedOverlay.style, {
		position: "fixed",

		top: "20px",
		left: "20px",

		display: "flex",
		alignItems: "center",
		justifyContent: "center",

		minWidth: "72px",
		minHeight: "40px",

		padding: "8px 14px",

		backgroundColor: "rgba(0, 0, 0, 0.75)",
		color: "#ffffff",

		fontFamily: "Arial, sans-serif",
		fontSize: "24px",
		fontWeight: "700",
		lineHeight: "1",

		borderRadius: "8px",
		border: "1px solid rgba(255,255,255,0.15)",

		boxSizing: "border-box",
		whiteSpace: "nowrap",

		zIndex: "2147483647",
		pointerEvents: "none",

		opacity: "0.9"
	});

	document.body.appendChild(speedOverlay);

	document.addEventListener("fullscreenchange", () => {
		const fullscreenElement = document.fullscreenElement;


		if (fullscreenElement) {
			fullscreenElement.appendChild(speedOverlay);
		} else {
			document.body.appendChild(speedOverlay);

			const videos = document.querySelectorAll("video");
			const videoElement = videos[0];

			updateSpeedOverlay(videoElement);
		}
	});

	function updateSpeedOverlay(videoElement) {
		speedOverlay.textContent = `${videoElement.playbackRate.toFixed(1)}×`;
	}

	let speedBeforeSpaceHeld=1;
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

		const videos = document.querySelectorAll("video");

		const videoElement = videos[0];

		if(!videoElement) return;

		if(event.key.toLowerCase() === 'l'){
			videoElement.playbackRate+=FORWARD_STEP;
			updateSpeedOverlay(videoElement);
		}

		if(event.key.toLowerCase() === 'h'){
			videoElement.playbackRate=Math.max(videoElement.playbackRate-BACKWARD_STEP,1);
			updateSpeedOverlay(videoElement);
		}

		if(event.key.toLowerCase() === 'r'){
			videoElement.playbackRate=1
			updateSpeedOverlay(videoElement);
		}

		if(event.code === "Space" && !event.repeat){//event.repeat is true, if this event is repeated(key is held down)
			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();
			//disables the default behaviour or the space key

			timer = setTimeout(()=>{
				speedBeforeSpaceHeld = videoElement.playbackRate
				spaceheld = true;
				videoElement.playbackRate = HOLD_SPEED;
				updateSpeedOverlay(videoElement);
			},200);
		}
		if(event.code === "Space" && event.repeat){// so that when its on repeat, it doesnt reach udemy's event lister and pause the video, instead this block prevents the default behaviour
			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();
			//disables the default behaviour or the space key
		}

		if(event.key.toLowerCase() === 'c'){
			videoElement.playbackRate = 1;
			updateSpeedOverlay(videoElement);
		}

	},true)//capture phase instead of bubble phase

	document.addEventListener("keyup",(event)=>{

		const tag = event.target.tagName;
		if (tag === "INPUT" || tag === "TEXTAREA" || event.target.isContentEditable) {
			return;
		}

		const videos = document.querySelectorAll("video");

		const videoElement = videos[0];

		if(!videoElement) return;

		if(event.code === "Space"){
			clearTimeout(timer);


			event.preventDefault();
			event.stopPropagation();
			event.stopImmediatePropagation();

			if(spaceheld === true){
				spaceheld = false;
				videoElement.playbackRate=speedBeforeSpaceHeld;
				updateSpeedOverlay(videoElement);
			}else{
				if(videoElement.paused)
					videoElement.play();
				else
					videoElement.pause();
			}
		}

	},true)//capture phase instead of bubble phase
}

init().catch(console.error);
