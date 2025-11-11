const { io } = require("socket.io-client");
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJudXJzZTEiLCJyb2xlIjoibnVyc2UiLCJpYXQiOjE3NjI4NTM5ODQsImV4cCI6MTc2Mjg2MTE4NH0.9hc9cLycNaQMALo0MjMWTidHlw0a2k2x08bqicRt3Fg";
const socket = io("http://localhost:4000", {
  auth: { token },
  transports: ["websocket"],
  timeout: 10000
});
socket.on("connect", () => console.log("connected", socket.id));
socket.on("connect_error", (e) => console.log("connect_error:", e.message));
socket.on("vitals:update", (d) => console.log("vitals:update", d));
