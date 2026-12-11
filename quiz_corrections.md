# AP Cybersecurity — Quiz Corrections

Original quiz screenshots with short explanations of the expected answers. The source shows selected answers and scores, not the official answer key; uncertain dropdown corrections are marked as likely.

## Unit 1

### Question 15 — Authentication factors

![Unit 1, question 15 — Authentication factors](Correction_Images/unit1-q15.png)

**Correct answer:** Something you are.

**Explanation:** Biometric authentication uses unique physical or behavioral traits, such as fingerprints or voice patterns, rather than an object you possess.

### Question 03 — Password attacks

![Unit 1, question 03 — Password attacks](Correction_Images/unit1-q03.png)

**Correct answer:** Brute-force attacks.

**Explanation:** Brute force systematically tries possible character combinations, while a dictionary attack uses a predefined list of likely passwords.

## Unit 2

### Question 02 — Password strength

![Unit 2, question 02 — Password strength](Correction_Images/unit2-q02.png)

**Correct answer:** `apple-spoon-horse-painting`

**Explanation:** A long passphrase made of unrelated words is generally harder to guess than a short password with predictable character substitutions.

### Question 04 — Prompt sanitization

![Unit 2, question 04 — Prompt sanitization](Correction_Images/unit2-q04.png)

**Correct answer:** Cleaning inputs to remove or neutralize hidden malicious commands before the AI processes them.

**Explanation:** Prompt sanitization reduces the risk of prompt injection by filtering or validating untrusted input; it does not encrypt the input or guarantee protection.

### Question 09 — Threat actors

![Unit 2, question 09 — Threat actors](Correction_Images/unit2-q09.png)

**Correct answer:** Transnational criminal organization.

**Explanation:** The large ransom demand and organized payment support suggest a financially motivated criminal operation rather than an ideologically motivated attack.

### Question 10 — CIA triad and asset categories

![Unit 2, question 10 — CIA triad and asset categories](Correction_Images/unit2-q10.png)

**Correct answer:** Confidentiality; likely Reputation + Data, and Financial Resources + Intellectual Property.

**Explanation:** Sensitive information was disclosed to an unauthorized recipient: customer SSNs are data, product blueprints are intellectual property, and bank details relate to financial resources. The disclosure can also harm reputation. Digital infrastructure itself was not directly compromised. The exact dropdown options and answer key are not shown.

### Question 13 — Physical network risk

![Unit 2, question 13 — Physical network risk](Correction_Images/unit2-q13.png)

**Correct answer:** Moderate risk, because the noncritical equipment could serve as a foothold to access other resources.

**Explanation:** An unlocked network closet could allow unauthorized physical access to the internal network. The risk comes from the switch providing network access, not from it storing highly sensitive data; actual severity depends on the network and its controls.

### Question 20 — Malware propagation

![Unit 2, question 20 — Malware propagation](Correction_Images/unit2-q20.png)

**Correct answer:** Worm.

**Explanation:** A worm can replicate and spread independently, whereas a virus generally attaches to a host file or program.

## Unit 3 — Part 1

### Question 09 — Hidden malware

![Unit 3 — Part 1, question 09 — Hidden malware](Correction_Images/unit3-part1-q09.png)

**Correct answer:** Rootkit.

**Explanation:** Rootkits conceal malicious processes or files and may interfere with system monitoring, making malware difficult to detect.

### Question 14 — IP address masking

![Unit 3 — Part 1, question 14 — IP address masking](Correction_Images/unit3-part1-q14.png)

**Correct answer:** NAT (Network Address Translation).

**Explanation:** NAT translates private IP addresses to public addresses, hiding individual internal addresses from external networks. A VPN primarily provides an encrypted tunnel.

### Question 20 — ARP poisoning

![Unit 3 — Part 1, question 20 — ARP poisoning](Correction_Images/unit3-part1-q20.png)

**Correct answer:** Trick devices into sending traffic through the attacker’s device instead of the correct one.

**Explanation:** ARP poisoning corrupts IP-to-MAC address mappings, redirecting local traffic toward an unintended device and potentially enabling interception.

### Question 27 — Wireless security

![Unit 3 — Part 1, question 27 — Wireless security](Correction_Images/unit3-part1-q27.png)

**Correct answer:** WPA3 (specifically WPA3-Personal).

**Explanation:** WPA3-Personal uses Simultaneous Authentication of Equals (SAE), which resists offline password-guessing attacks based on captured exchanges.

## Unit 3 — Part 2

### Question 11 — Firewall selection

![Unit 3 — Part 2, question 11 — Firewall selection](Correction_Images/unit3-part2-q11.png)

**Correct answer:** A next-generation firewall (NGFW), because it can inspect packet payloads and filter by application type.

**Explanation:** Unlike a basic stateful firewall, an NGFW can identify suspicious application-level traffic using deeper inspection and threat detection features, where traffic is inspectable.

### Question 14 — ACL direction

![Unit 3 — Part 2, question 14 — ACL direction](Correction_Images/unit3-part2-q14.png)

**Correct answer:** Likely: Inbound | 10.0.1.0/24 | 443 | TCP | Allow.

**Explanation:** The quiz appears to treat traffic as inbound relative to the web server or its protected network. HTTPS normally uses TCP port 443. Direction depends on the firewall interface, so outbound could be correct from the source segment’s perspective.
