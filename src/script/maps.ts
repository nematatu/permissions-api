import L from "leaflet";

const map = L.map("map").setView([35.681, 139.767], 13);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

let marker: L.Marker | null = null;

export const showLocationOnMap = (lat: number, lng: number) => {
	map.setView([lat, lng], 16);
	if (marker) {
		marker.setLatLng([lat, lng]);
	} else {
        marker = L.marker([lat, lng]).addTo(map)
    }
};
