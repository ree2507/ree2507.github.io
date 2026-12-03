---
title: 'Understanding HTTP and HTTPS: From a Campus Gossip Analogy to the Technical Definition'
date: 2026-01-08
summary: Why one extra letter makes HTTPS safe, explained through two couriers in a campus canteen.
---

When browsing the internet, we often see the `http://` or `https://` prefix in the browser's address bar. The two differ by a single letter, but that difference decides how safe our data is online.

## A Simple Analogy: Two Information Couriers on Campus

Think of HTTP and HTTPS as the two busiest couriers on the internet. Both carry data back and forth between your browser and a website's server, but they work in opposite ways.

**HTTP** (*Hypertext Transfer Protocol*) is the courier with a loose mouth. If you hand it a secret, a password or a card number, it announces it through a megaphone in the middle of the campus canteen at lunch. Every piece of data is sent as plain text with no encryption. Anyone on the same Wi-Fi network can listen in on the conversation (*packet sniffing*), and can even insert or change the message in transit (*Man-in-the-Middle attack*) before it reaches its destination.

That dangerous gap led to a far safer upgrade, **HTTPS** (*Hypertext Transfer Protocol Secure*). The extra **S** means the protocol is guarded by a security layer called **TLS/SSL** (*Transport Layer Security* / *Secure Sockets Layer*).

If HTTP shouts in the canteen, HTTPS works like a confidential conversation in a soundproof room:

* **Identity verification (authentication):** Before any data is exchanged, HTTPS checks the destination server's digital certificate (*SSL certificate*). This confirms the server is genuine and not a lookalike site posing to steal credentials (*phishing*).
* **Encrypted communication (encryption):** Once the identity is verified, the browser and server agree on a shared secret key (*handshake*). Everything sent along the way is scrambled. A third party tapping the network captures only random characters it cannot read.
* **Message integrity (data integrity):** Data sent over HTTPS arrives intact, and no third party can modify it or inject malicious code in transit.

## A Short History and Where Things Stand Today

The need for HTTPS started in **1994**, when online shopping was taking off and internet users needed a safe way to send credit card numbers. Seeing how exposed HTTP was, the browser company **Netscape** built a security layer called **SSL** (*Secure Sockets Layer*) and combined it with HTTP, which produced HTTPS.

In time, the early SSL versions were found to have security flaws. In 1999 the internet standards body (IETF) took over development, rebuilt the cryptography and reintroduced it under a stronger name: **TLS** (*Transport Layer Security*). TLS is what actually secures HTTPS connections today, though the term SSL is still widely used.

More than 95% of global internet traffic now uses HTTPS. Three main factors drove that shift:

1. **Browser warnings:** Google Chrome and other modern browsers began marking sites that still use unencrypted HTTP with a "Not secure" warning.
2. **Search ranking:** Search engines such as Google rank sites that use HTTPS higher.
3. **Free certificates:** Services such as **Let's Encrypt** made SSL/TLS certificates available at no cost, so site owners no longer had to pay a large fee to secure their sites.

Strictly speaking, HTTPS is not a new protocol that replaces HTTP. It is HTTP running inside the TLS protective layer. Plain HTTP now mostly survives on local networks (such as a Wi-Fi router's settings page at `192.168.1.1`) and on old sites nobody maintains anymore.

---

## In short

**HTTP (*Hypertext Transfer Protocol*)** is an application layer protocol for transmitting data on the World Wide Web. It uses a client-server model: the browser (*client*) requests documents such as HTML, images or scripts, and the *server* responds. HTTP sends all of that data as plain text (*plaintext*) over port 80, which leaves it open to eavesdropping and to data being altered along the way (*Man-in-the-Middle attack*).

**HTTPS (*Hypertext Transfer Protocol Secure*)** is the secure extension of HTTP. It wraps the communication in the **TLS** (*Transport Layer Security*) cryptographic protocol, the successor to **SSL** (*Secure Sockets Layer*), and operates on port 443. It guarantees three main security properties in a data exchange:

* **Confidentiality:** All data is encrypted during transmission, so a third party tapping the network cannot read it.
* **Integrity:** Data cannot be changed, corrupted or injected with malicious code while travelling between client and server.
* **Authentication:** A digital certificate (*SSL/TLS certificate*) issued by a *Certificate Authority* (CA) verifies that the destination server is genuine.

---

## References

1. [MDN Web Docs (Mozilla) - An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
2. IETF RFC 9110 ([HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)) and RFC 8446 ([The Transport Layer Security Protocol Version 1.3](https://www.rfc-editor.org/rfc/rfc8446.html))
3. [Google Transparency Report - HTTPS encryption on the web](https://transparencyreport.google.com/https/overview)
