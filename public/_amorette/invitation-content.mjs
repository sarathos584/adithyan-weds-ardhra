// The Next route embeds the same content used in the server-rendered snapshot.
const data = document.getElementById("invitation-content");
export const invitation = JSON.parse(data.textContent);
