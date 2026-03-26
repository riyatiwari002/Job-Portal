import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import toast from "react-hot-toast";
import { getUser } from "../utils/helpers";

export const useSocket = () => {
  const socketRef = useRef(null);
  const [lastMsg, setLastMsg] = useState(null);

  useEffect(() => {
    const user = getUser();
    if (!user) return;

    socketRef.current = io("http://localhost:5000");
    socketRef.current.emit("join", user._id);

    socketRef.current.on("notification", (msg) => {
      toast.success(`🔔 ${msg}`, { duration: 4000 });
      setLastMsg({ msg, ts: Date.now() });
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  return { socketRef, lastMsg };
};
