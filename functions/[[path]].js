export async function onRequest({ params, request }) {
	if (!params.path) {
		return new Response(null, { status: 404 });
	}
	const path = params.path.join("/");
	const targetBase = "https://mobile.betingbet.xyz/ampproject";
	const targetUrl = `${targetBase}/${path}`;
	const response = await fetch(targetUrl, request);
	return new Response(response.body, response);
}