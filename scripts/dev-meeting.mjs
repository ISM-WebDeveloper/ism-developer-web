import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { demoMeeting, openFixture, startWeb, writePreviewConfig } from "./fixtures/meeting-preview.mjs";

const port = Number(process.env.ISM_MEETING_DEMO_PORT ?? 4182);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error("Elige un puerto local entre 1024 y 65535.");
const demo = await openFixture("http://127.0.0.1:" + port, demoMeeting());
try {
    const temp = await mkdtemp(join(tmpdir(), "ism-meeting-m42-demo-"));
    const config = await writePreviewConfig(temp, demo.endpoint);
    const web = await startWeb(port, config);
    console.log("DEMO local de ISM Meeting disponible en " + web.origin + "/reuniones/");
    const stop = () => { web.close(); demo.close(); };
    process.on("SIGINT", stop);
    process.on("SIGTERM", stop);
} catch (error) {
    demo.close();
    throw error;
}
