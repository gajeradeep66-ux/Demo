import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import ChatHeader from './components/ChatHeader.jsx';
import JoinRoomCard from './components/JoinRoomCard.jsx';
import MessageInput from './components/MessageInput.jsx';
import MessageList from './components/MessageList.jsx';

export default function App() {
  const [username, setUsername] = useState('');
  const [roomId, setRoomId] = useState('room-1');
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState('');

  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [typingUser, setTypingUser] = useState('');
  const [connected, setConnected] = useState(false);

  const socketRef = useRef(null);
  const typingTimerRef = useRef(null);

  useEffect(() => {
    const socket = io();
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    socket.on('joined_room', async ({ roomId: activeRoom }) => {
      setError('');
      setJoined(true);
      try {
        const res = await fetch(`/api/messages/${encodeURIComponent(activeRoom)}`);
        if (res.ok) {
          const history = await res.json();
          setMessages(history);
        }
      } catch {
        setMessages([]);
      }
    });

    socket.on('room_full', ({ message }) => setError(message));
    socket.on('join_error', ({ message }) => setError(message));
    socket.on('chat_error', ({ message }) => setError(message));

    socket.on('room_users', (list) => setUsers(list));

    socket.on('receive_message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on('system_message', (sys) => {
      setMessages((prev) => [...prev, { ...sys, system: true }]);
    });

    socket.on('partner_typing', ({ username: who }) => {
      setTypingUser(who);
    });

    socket.on('partner_stop_typing', () => {
      setTypingUser('');
    });

    return () => {
      clearTimeout(typingTimerRef.current);
      socket.disconnect();
    };
  }, []);

  const handleJoin = (e) => {
    e.preventDefault();
    setError('');

    const cleanName = username.trim();
    const cleanRoom = roomId.trim();
    if (!cleanName || !cleanRoom) {
      setError('Enter both your name and a room ID.');
      return;
    }

    socketRef.current?.emit('join_room', {
      roomId: cleanRoom,
      username: cleanName,
    });
  };

  const handleLeave = () => {
    socketRef.current?.emit('leave_room');
    setJoined(false);
    setUsers([]);
    setMessages([]);
    setTypingUser('');
    setText('');
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setText(value);

    const socket = socketRef.current;
    if (!socket || !joined) return;

    socket.emit('typing', { roomId: roomId.trim(), username: username.trim() });
    clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      socket.emit('stop_typing', { roomId: roomId.trim() });
    }, 800);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const cleanText = text.trim();
    if (!cleanText || !socketRef.current) return;

    socketRef.current.emit('send_message', {
      roomId: roomId.trim(),
      sender: username.trim(),
      text: cleanText,
    });
    socketRef.current.emit('stop_typing', { roomId: roomId.trim() });
    setText('');
  };

  if (!joined) {
    return (
      <main className="page">
        <JoinRoomCard
          username={username}
          roomId={roomId}
          error={error}
          connected={connected}
          onUsernameChange={setUsername}
          onRoomIdChange={setRoomId}
          onJoin={handleJoin}
        />
      </main>
    );
  }

  const cleanUser = username.trim();
  const partner = users.find((u) => u !== cleanUser);

  return (
    <main className="page">
      <section className="chat-shell" aria-label="Live chat room">
        <ChatHeader
          roomId={roomId.trim()}
          partner={partner}
          onLeave={handleLeave}
        />
        <MessageList
          messages={messages}
          currentUser={cleanUser}
          typingUser={typingUser}
        />
        <MessageInput
          value={text}
          onChange={handleInputChange}
          onSend={handleSend}
        />
      </section>
    </main>
  );
}
