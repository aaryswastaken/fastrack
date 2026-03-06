console.log("Hello via Bun!");

Bun.serve({
    port: 3000,
    hostname: "0.0.0.0",
    routes: {
        "/": Bun.file("./static/index.html"),
	"/vis": Bun.file("./static/vis.html"),
	"/acc": Bun.file("./static/test_acc.html")
    }
})
