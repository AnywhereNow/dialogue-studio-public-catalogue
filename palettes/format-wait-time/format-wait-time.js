module.exports = function (RED) {
    function FormatWaitTime(config) {
        RED.nodes.createNode(this, config);
        this.on("input", (msg, send, done) => {
            const seconds = msg.payload;
            if (!Number.isSafeInteger(seconds) || seconds < 0) {
                done(new Error("Expected msg.payload to be a non-negative whole number of seconds."));
                return;
            }
            if (seconds === 0) {
                msg.payload = "no estimated wait";
            } else if (seconds < 60) {
                msg.payload = "less than a minute";
            } else {
                const minutes = Math.round(seconds / 60);
                msg.payload = `about ${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
            }
            send(msg);
            done();
        });
    }
    RED.nodes.registerType("format-wait-time", FormatWaitTime);
};
