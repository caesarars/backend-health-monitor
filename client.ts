const { io } = require("socket.io-client");
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJudXJzZTEiLCJyb2xlIjoibnVyc2UiLCJpYXQiOjE3NjI5MzU1MjUsImV4cCI6MTc2Mjk0MjcyNX0.z7oaspQzuPl7KkXmeF3Wcxu1Mtm5Wx10xfwhiVS__0Y";
const socket = io("http://localhost:4000", {
  auth: { token },
  transports: ["websocket"],
  timeout: 10000
});
socket.on("connect", () => console.log("connected", socket.id));
socket.on("connect_error", (e) => console.log("connect_error:", e.message));
socket.on("vitals:update", (vitalUpdate) => console.log("VITAL UPDATE : ", vitalUpdate ))
