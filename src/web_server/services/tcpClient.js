const net = require('net');

class TCPClient {
    #client;
    #host;
    #port;
    #isConnected;
    #isConnecting;
    #buffer;
    #queue;
    #isProcessing;

    constructor(host, port) {
        this.#host = host;
        this.#port = port;
        this.#isConnected = false;
        this.#isConnecting = false;
        this.#buffer = '';
        this.#queue = [];
        this.#isProcessing = false;
    }

    #init() {
        if (this.#isConnected || this.#isConnecting) return;
        this.#isConnecting = true;
        this.#client = new net.Socket();

        this.#client.connect(this.#port, this.#host, () => {
            this.#isConnected = true;
            this.#isConnecting = false;
            this.#processQueue();
        });

        this.#client.on('data', (data) => {
            this.#buffer += data.toString();
            this.#handleIncomingData();
        });

        this.#client.on('close', () => {
            this.#isConnected = false;
            this.#isConnecting = false;
            // Reconnect if there are pending items
            if (this.#queue.length > 0) {
                setTimeout(() => this.#init(), 1000);
            }
        });

        this.#client.on('error', (err) => {
            this.#failCurrentRequest(err);
        });
    }

    sendCommand(command) {
        return new Promise((resolve, reject) => {
            this.#queue.push({ command, resolve, reject });
            if (!this.#isConnected && !this.#isConnecting) {
                this.#init();
            } else {
                this.#processQueue();
            }
        });
    }

    #processQueue() {
        if (this.#isProcessing || this.#queue.length === 0 || !this.#isConnected) {
            return;
        }

        this.#isProcessing = true;
        const currentItem = this.#queue[0];
        
        this.#client.write(currentItem.command + '\n');
    }

    #handleIncomingData() {
        if (this.#queue.length === 0) return;

        const currentItem = this.#queue[0];
        let firstNewlineIdx = this.#buffer.indexOf('\n');
        
        // C++ Server bug fallback for statuses that don't append \n
        if (firstNewlineIdx === -1) {
            const knownStatuses = ['201 Created', '204 No Content', '404 Not Found', '400 Bad Request'];
            for (const status of knownStatuses) {
                if (this.#buffer.startsWith(status)) {
                    const fullResponse = this.#buffer.substring(0, status.length);
                    this.#buffer = this.#buffer.substring(status.length);
                    this.#resolveCurrentRequest(fullResponse);
                    return;
                }
            }
            return; // Wait for more data
        }

        const firstLine = this.#buffer.substring(0, firstNewlineIdx).trim();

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

    #resolveCurrentRequest(response) {
        const item = this.#queue.shift();
        this.#isProcessing = false;
        if (item) item.resolve(response.trim());
        
        if (this.#queue.length > 0) {
            this.#processQueue(); 
        } else {
            // Close the connection so we don't hold the single-threaded C++ server hostage!
            if (this.#client) this.#client.destroy();
            this.#isConnected = false;
            this.#isConnecting = false;
        }
    }

    #failCurrentRequest(error) {
        const item = this.#queue.shift();
        this.#isProcessing = false;
        if (item) item.reject(error);
        
        if (this.#queue.length > 0) {
            this.#processQueue();
        } else {
            if (this.#client) this.#client.destroy();
            this.#isConnected = false;
            this.#isConnecting = false;
        }
    }
}

const host = process.env.TCP_HOST || '127.0.0.1';
const port = parseInt(process.env.TCP_PORT || '8080', 10);
const tcpClientInstance = new TCPClient(host, port);

module.exports = {
    sendCommandToTCP: (command) => tcpClientInstance.sendCommand(command)
};