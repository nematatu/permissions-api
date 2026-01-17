import { showLocationOnMap } from "./maps";

const log = (msg: string) => {
	const el = document.getElementById("log");
	if (!el) return;
    el.style.display = "block";
	el.textContent += msg + "\n";
};

const checkElement = document.getElementById("check");

const geolocation = navigator.geolocation;

checkElement!.addEventListener("click", async () => {
	if (!("permissions" in navigator)) {
		log("This page doesn't support Permissions API");
		return;
	}
	const status = await navigator.permissions.query({
		name: "geolocation" as PermissionName,
	});

	handlePermissionsState(status.state);
	status.onchange = () => {
		log(`changed: ${status.state}`);
	};
});

let gLocation: GeolocationPosition;

function handlePermissionsState(state: PermissionState) {
	switch (state) {
		case "denied":
			log("denied");
			return;
		case "granted":
			getLocation();
			return;
		case "prompt":
			getLocation();
			return;
	}
}

function appendLogLines(text: string) {
	const el = document.getElementById("log");
	if (!el) return;

    el.style.display = "block";
	const lines = text.split("\n");
	for (const line of lines) {
		const div = document.createElement("div");
		div.className = "log-line";
		div.textContent = line;
		el.appendChild(div);
	}
}

export function getLocation() {
	geolocation.getCurrentPosition(
		(l) => {
			console.log("success");
			gLocation = l;
			showLocationOnMap(l.coords.latitude, l.coords.longitude);
			appendLogLines(prettyPrintJson(l));
		},
		(e) => console.log("error", e),
	);
}

function prettyPrintJson(json: GeolocationPosition) {
	return JSON.stringify(
		{
			latitude: json.coords.latitude,
			longitude: json.coords.longitude,
			accuracy: json.coords.accuracy,
		},
		null,
		2,
	);
}
