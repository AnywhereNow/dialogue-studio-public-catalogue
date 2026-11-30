# Format Wait Time

Turn an estimated wait in seconds into an English phrase for a chat message or spoken announcement. The node formats an estimate supplied by your flow; it does not predict queue times or call an external service.

Set `msg.payload` to a non-negative whole number. For example, `185` produces `"about 3 minutes"`. Other message fields are preserved. Zero produces `"no estimated wait"`; waits under a minute produce `"less than a minute"`. Use a Catch node to handle invalid input.

After installation, choose **Import > Examples** and open **format-a-queue-estimate** from this package. Deploy, click **185 seconds**, and read the phrase in the Debug sidebar.
