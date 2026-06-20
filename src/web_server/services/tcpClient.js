const net = require('net');

class TCPClient {
    #client;
    #host;
    #port;
    #isConnected;
    #buffer;
    #queue;
    #isProcessing;

    // Initialize the TCP client and set up event handlers
    constructor(host, port) {
        this.#host = host;
        this.#port = port;
        this.#client = new net.Socket();
        this.#isConnected = false;
        this.#buffer = '';
        this.#queue = [];
        this.#isProcessing = false;

        this.#init();
    }

    // Set up TCP connection and event listeners
    #init() {
        // Attempt to connect to the TCP server
        this.#client.connect(this.#port, this.#host, () => {
            this.#isConnected = true;
            this.#processQueue();
        });

        // Handle incoming data from the TCP server
        this.#client.on('data', (data) => {
            this.#buffer += data.toString();
            this.#handleIncomingData();
        });

        // Handle connection closure and attempt auto-reconnection
        this.#client.on('close', () => {
            console.warn('[TCPClient] Connection closed. Attempting auto-reconnection in 5 seconds...');
            this.#isConnected = false;
            this.#isProcessing = false;
            setTimeout(() => this.#init(), 5000);
        });

        // Handle socket errors and reject the current request if an error occurs
        this.#client.on('error', (err) => {
            console.error('[TCPClient] Socket error encountered:', err.message);
            this.#failCurrentRequest(err);
        });
    }

    // Send a command to the TCP server and return a promise that resolves with the response
    sendCommand(command) {
        return new Promise((resolve, reject) => {
            this.#queue.push({ command, resolve, reject });
            this.#processQueue();
        });
    }

    // Process the command queue, ensuring only one command is sent at a time
    #processQueue() {
        if (this.#isProcessing || this.#queue.length === 0 || !this.#isConnected) {
            return;
        }

        this.#isProcessing = true;
        const currentItem = this.#queue[0];
        
        this.#client.write(currentItem.command + '\n');
    }

    // Handle incoming data from the TCP server and resolve the corresponding promise based on the response format
    #handleIncomingData() {
        if (this.#queue.length === 0) return;

        const currentItem = this.#queue[0];
        const firstNewlineIdx = this.#buffer.indexOf('\n');
        
        if (firstNewlineIdx === -1) return;

        const firstLine = this.#buffer.substring(0, firstNewlineIdx).trim();

        // Handle multi-line responses for specific commands based on the first line of the response
        if (firstLine === '200 Ok') {
            const secondNewlineIdx = this.#buffer.indexOf('\n', firstNewlineIdx + 1);
            if (secondNewlineIdx !== -1) {
                const thirdNewlineIdx = this.#buffer.indexOf('\n', secondNewlineIdx + 1);
                if (thirdNewlineIdx !== -1) {
                    const fullResponse = this.#buffer.substring(0, thirdNewlineIdx + 1);
                    this.#buffer = this.#buffer.substring(thirdNewlineIdx + 1);
                    this.#resolveCurrentRequest(fullResponse);
                }
            }
            return;
        }

        // Special handling for HELP command responses that may contain multiple lines until a specific terminator is found
        if (!firstLine.match(/^(201|204|400|404)/) && currentItem.command.toUpperCase() === 'HELP') {
            const helpEndIdx = this.#buffer.indexOf('help\n');
            if (helpEndIdx !== -1) {
                const fullResponse = this.#buffer.substring(0, helpEndIdx + 5);
                this.#buffer = this.#buffer.substring(helpEndIdx + 5);
                this.#resolveCurrentRequest(fullResponse);
            }
            return;
        }

        const fullResponse = this.#buffer.substring(0, firstNewlineIdx + 1);
        this.#buffer = this.#buffer.substring(firstNewlineIdx + 1);
        this.#resolveCurrentRequest(fullResponse);
    }

    // Resolve the current request's promise with the response from the TCP server
    #resolveCurrentRequest(response) {
        const item = this.#queue.shift();
        this.#isProcessing = false;
        if (item) item.resolve(response.trim());
        this.#processQueue(); 
    }

    // Reject the current request's promise with an error if a socket error occurs
    #failCurrentRequest(error) {
        const item = this.#queue.shift();
        this.#isProcessing = false;
        if (item) item.reject(error);
        this.#processQueue();
    }
}

// Create a singleton instance of the TCPClient with the specified host and port, and export a function to send commands to the TCP server
const host = process.env.TCP_HOST || '127.0.0.1';
const port = parseInt(process.env.TCP_PORT || '8080', 10);
const tcpClientInstance = new TCPClient(host, port);

module.exports = {
    sendCommandToTCP: (command) => tcpClientInstance.sendCommand(command)
};