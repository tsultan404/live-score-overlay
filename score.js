async function loadScore() {
    try {
        const res = await fetch("https://api.cricapi.com/v1/cricket?apikey=YOUR_KEY");
        const data = await res.json();

        const match = data.data[0]; // first match

        document.getElementById("teamA").innerText = match.teams[0];
        document.getElementById("scoreA").innerText = match.score[0].r+" / "+match.score[0].w;
        document.getElementById("oversA").innerText = "Ov: " + match.score[0].o;

        document.getElementById("bat1").innerText = match.batsman[0].name + " " + match.batsman[0].r + "(" + match.batsman[0].b + ")";
        document.getElementById("bat2").innerText = match.batsman[1].name + " " + match.batsman[1].r + "(" + match.batsman[1].b + ")";

    } catch (err) {
        console.log("API error", err);
    }
}

setInterval(loadScore, 5000);
loadScore();
