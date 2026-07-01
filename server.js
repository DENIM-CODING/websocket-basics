import { WebSocketServer , WebSocket} from "ws";

//very own Web Socket Server
const wss = new WebSocketServer({port: 8080});

//Connection Event
//socket contains the individual connection to one client and req contains header, ip add etc from upgrade req

// 0: CONNECTING
// 1: OPEN (the only state we can safely use .send())
// 2: CLOSING
// 3: CLOSED
// if we try to send in other then server might throw error or leak memory

wss.on('connection', (socket,request) => {
    const ip = request.socket.remoteAddress

    socket.on('message',(rawData) => {
        //since raw data is binary or buffer so we need to convert to string or text.
        const message = rawData.toString();
        console.log({rawData});

        wss.clients.forEach((client) => {
            if(client.readyState === WebSocket.OPEN) client.send(`Server Broadcast: ${message}`);
        })
    });

    //error listener: if a client internet flickers then socket might throw error and if we don't catch it then the whole server will crash.
    socket.on('error', (err) => {
        console.error(`Error: ${err.message}: ${ip}`);
    });

    //socket cleanup
    socket.on('close',() => {
        console.log('Client Disconnected');
    })

});

console.log("Web socket server live on ws://localhost:8080")

