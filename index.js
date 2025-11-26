const express = require("express");
const app = express();
const PORT = 3000;

// -------------------------------------------------------
//  STORE THE ENTIRE TEXT INSIDE A TEMPLATE LITERAL
// -------------------------------------------------------
const content = `
1. Detailed Report on Devices in Different Layers of Computer Network Architecture

Introduction
Computer networks are structured based on layered architectures. The OSI (Open Systems Interconnection) model divides network functions into 7 layers, where each layer has specific roles and devices that operate within that layer.

This layered approach ensures:
Standardization
Interoperability
Troubleshooting
Scalability

Below is a detailed layer-by-layer explanation of all devices in the OSI architecture.

OSI Model Layers and Devices

1. Physical Layer Devices (Layer 1)
Role of Physical Layer:
- Transmits raw bits (0s and 1s)
- Deals with cables, connectors, signals
- Defines electrical, optical, mechanical characteristics

Devices at Physical Layer:
1. Cables
   - Twisted Pair (UTP/STP) used in Ethernet
   - Coaxial Cable used in cable TV and older Ethernet
   - Optical Fiber used for high-speed data transmission
2. Connectors
   - RJ-45 for Ethernet
   - RJ-11 for telephone lines
3. Repeaters
   - Regenerate and strengthen weak signals
4. Hubs (Multiport Repeaters)
   - Broadcasts to all ports
   - No intelligence, no filtering
5. NIC (Network Interface Card)
   - Converts data to signals
   - Provides physical connectivity

2. Data Link Layer Devices (Layer 2)
Role:
- MAC addressing
- Error detection
- Framing
- Access control (CSMA/CD, CSMA/CA)

Devices:
1. Switches
   - Forward frames using MAC table
   - Each port is one collision domain
2. Bridges
   - Connect LAN segments
   - Filter based on MAC
3. Access Points (Layer 2 APs)
   - Connect wireless devices
4. Modems (Layer 1 and 2)
   - Convert digital to analog and vice versa

3. Network Layer Devices (Layer 3)
Role:
- Logical addressing (IP)
- Routing
- Best path selection

Devices:
1. Routers
   - Main layer 3 device
2. Layer 3 Switch
   - High-speed routing inside LAN
3. Gateways
   - Connect dissimilar networks
4. Firewalls (partially layer 3)
   - Filter based on IP rules

4. Transport Layer Devices (Layer 4)
Role:
- End-to-end communication
- Segmentation
- Flow and error control
- Protocols: TCP, UDP

Devices:
1. Load Balancers
   - Distribute traffic based on TCP and UDP ports
2. Layer 4 Firewalls
   - Block based on port numbers
3. NAT Devices
   - Translate private and public IP addresses

5. Session Layer Devices (Layer 5)
Role:
- Establish, manage, terminate sessions

Devices and Software:
- Session Border Controllers (SBC)
- Remote Desktop Gateways
- NetBIOS and RPC session managers

6. Presentation Layer Devices (Layer 6)
Role:
- Encryption
- Compression
- Data translation

Devices and Software:
- Hardware Security Modules (HSM)
- SSL Accelerators
- Codecs

7. Application Layer Devices (Layer 7)
Role:
- Provides network services to applications

Devices:
- Application Layer Gateways (ALGs)
- Proxy Servers
- Web Servers
- Mail Servers
- DNS Servers
- FTP and SFTP Servers

Summary Table (Layer-wise Devices)
Layer 1: Cables, Hubs, Repeaters, NIC, Connectors
Layer 2: Switches, Bridges, APs, Modems
Layer 3: Routers, L3 Switches, Gateways, Firewalls
Layer 4: Load Balancers, NAT, L4 Firewalls
Layer 5: SBCs, Session Managers
Layer 6: HSMs, SSL Accelerators, Codecs
Layer 7: Proxy, DNS, Web and Mail Servers

---------------------------------------------------------
2. C Program: Separate Network and Host ID, Determine Class
---------------------------------------------------------

#include <stdio.h>
#include <stdlib.h>

int main() {
    char ip[20];
    int a, b, c, d;

    printf("Enter IPv4 address (example: 192.168.1.5): ");
    scanf("%s", ip);

    sscanf(ip, "%d.%d.%d.%d", &a, &b, &c, &d);

    printf("\nGiven IP: %s\n", ip);

    if (a >= 1 && a <= 126) {
        printf("Class: A\n");
        printf("Network ID: %d.0.0.0\n", a);
        printf("Host ID: 0.%d.%d.%d\n", b, c, d);
    }
    else if (a >= 128 && a <= 191) {
        printf("Class: B\n");
        printf("Network ID: %d.%d.0.0\n", a, b);
        printf("Host ID: 0.0.%d.%d\n", c, d);
    }
    else if (a >= 192 && a <= 223) {
        printf("Class: C\n");
        printf("Network ID: %d.%d.%d.0\n", a, b, c);
        printf("Host ID: 0.0.0.%d\n", d);
    }
    else if (a >= 224 && a <= 239) {
        printf("Class: D (Multicast)\n");
    }
    else if (a >= 240 && a <= 255) {
        printf("Class: E (Experimental)\n");
    }
    else {
        printf("Invalid IP Address\n");
    }

    return 0;
}

---------------------------------------------------------
3. C Program for CRC Generation and Error Detection
---------------------------------------------------------

#include <stdio.h>
#include <string.h>

void XOR(char *a, char *b) {
    for (int i = 0; i < strlen(b); i++) {
        a[i] = (a[i] == b[i]) ? '0' : '1';
    }
}

void crc(char data[], char generator[], char remainder[]) {
    char temp[200];
    strcpy(temp, data);

    int data_len = strlen(data);
    int gen_len = strlen(generator);

    for (int i = 0; i <= data_len - gen_len; i++) {
        if (temp[i] == '1') {
            char segment[200];
            strncpy(segment, temp + i, gen_len);
            segment[gen_len] = '\0';

            XOR(segment, generator);

            for (int j = 0; j < gen_len; j++) {
                temp[i + j] = segment[j];
            }
        }
    }

    strcpy(remainder, temp + data_len - (gen_len - 1));
}

void build_transmitted(char data[], char remainder[], char transmitted[]) {
    strcpy(transmitted, data);
    strcat(transmitted, remainder);
}

int main() {
    char data[200], generator[200], received[200];

    printf("Enter original data (sender): ");
    scanf("%s", data);

    printf("Enter generator polynomial (e.g., 1101): ");
    scanf("%s", generator);

    int gen_len = strlen(generator);
    char data_appended[200];
    strcpy(data_appended, data);
    for (int i = 0; i < gen_len - 1; i++) strcat(data_appended, "0");

    char remainder[200];
    crc(data_appended, generator, remainder);

    char transmitted[200];
    build_transmitted(data, remainder, transmitted);

    printf("\nTransmitted Codeword: %s\n", transmitted);

    printf("Enter received data: ");
    scanf("%s", received);

    char dummy[200];
    crc(received, generator, dummy);

    int error = 0;
    for (int i = 0; i < strlen(generator) - 1; i++) {
        if (dummy[i] != '0') {
            error = 1;
            break;
        }
    }

    if (error)
        printf("Result: Data is CORRUPTED\n");
    else
        printf("Result: Data is HEALTHY\n");

    return 0;
}

---------------------------------------------------------
4. TCP Client Server Program (Uppercase Conversion)
---------------------------------------------------------

server.py

import socket

server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
server_socket.bind(("0.0.0.0", 8080))
server_socket.listen(1)
print("Server is listening on port 8080...")

conn, addr = server_socket.accept()
print("Connected with:", addr)

data = conn.recv(1024).decode()
print("Received:", data)

data = data.upper()
conn.send(data.encode())

conn.close()
server_socket.close()

client.py

import socket

client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
client_socket.connect(("127.0.0.1", 8080))

msg = input("Enter message: ")
client_socket.send(msg.encode())

data = client_socket.recv(1024).decode()
print("From Server:", data)

client_socket.close()

---------------------------------------------------------
5. Wireshark: Capture and Filter Packets
---------------------------------------------------------

a. Capture Ethernet and WiFi Packets:
- Open Wireshark
- Select correct interface (Ethernet or WiFi)
- Start capture
- Generate traffic (open google.com)
- Stop capture

b. Packet Filters:
TCP: tcp
UDP: udp
HTTP: http
DNS: dns
ARP: arp
ICMP: icmp

c. Capture Telnet Packets:
All Telnet packets:
tcp.port == 23

Telnet to specific host:
tcp.port == 23 and ip.addr == host_ip

To host:
tcp.port == 23 and ip.dst == host_ip

From host:
tcp.port == 23 and ip.src == host_ip
`;

// -------------------------------------------------------
//  ROOT ROUTE - SEND THE FULL TEXT
// -------------------------------------------------------
app.get("/", (req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.send(content);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
