const test = require("node:test");
const assert = require("node:assert/strict");
const register = require("../format-wait-time");

function run(payload) {
    let input, output, error;
    register({ nodes: {
        createNode(node) { node.on = (event, handler) => { if (event === "input") input = handler; }; },
        registerType(type, Node) { new Node({}); }
    } });
    input({ payload, topic: "queue" }, msg => { output = msg; }, err => { error = err; });
    return { output, error };
}

test("formats zero, sub-minute, singular and rounded plural waits", () => {
    for (const [seconds, phrase] of [[0, "no estimated wait"], [1, "less than a minute"],
        [59, "less than a minute"], [60, "about 1 minute"], [89, "about 1 minute"],
        [90, "about 2 minutes"], [185, "about 3 minutes"]]) {
        assert.deepEqual(run(seconds), { output: { payload: phrase, topic: "queue" }, error: undefined });
    }
});

test("rejects invalid estimates without emitting a message", () => {
    for (const value of [-1, 0.5, "185", null, undefined, Infinity, NaN]) {
        const { output, error } = run(value);
        assert.equal(output, undefined);
        assert.match(error.message, /whole number of seconds/);
    }
});
