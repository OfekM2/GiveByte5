import sys
import socket

def main():
    args = sys.argv
    # Check if the correct number of command line arguments was provided (script name, IP, port).
    if len(args) != 3:
        # print("Error: Please provide the server IP and port as command line arguments.")
        return
    # Store the IP address and port.
    server_ip = args[1]
    port = int(args[2])

# Initialize the client socket object (AF_INET, SOCK_STREAM).
    client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

# Establish a connection to the server using the extracted IP and port.
# NOTE: should remove later if needed, but for now we want to print an error message if the connection fails instead of crashing the program.
    try:
        client_socket.connect((server_ip, port))
        # print(f"Connected to server at {server_ip}:{port}")
    except Exception as e:
        # print(f"Error connecting to server: {e}")
        return
    while True:
    # Wait for User Input
    # Read a command line from the user via the standard console input.
        command = input();
    #Send Command to Server
        client_socket.sendall((command + "\n").encode())
    # Receive and Display Server Response
        response = client_socket.recv(4096).decode()
    # end="" to avoid adding an extra newline since the server response already includes one.
        print(response, end="")  
    pass

if __name__ == "__main__":
    main()

