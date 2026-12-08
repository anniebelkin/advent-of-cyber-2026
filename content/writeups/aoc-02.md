# Overview

This room, "Key Under the Mat", explores common password security weaknesses and how attackers exploit predictable credentials. Through practical examples and interactive challenges, we examine password attacks, personal information leaks, credential reuse, and multi-factor authentication.

> **TL;DR:** Use long, unpredictable, unique passwords. Password managers help protect credentials, while MFA adds another layer of security.

# Walkthrough

## 1. Understanding Weak Passwords

> **TL;DR:** Common words, personal information, and predictable patterns make passwords easy to guess.

The investigation reveals that several compromised elf accounts used weak passwords:

- `snowflake123`
- `santa`
- `wareville1`

Other common password mistakes include:

- **Keyboard patterns:** Such as `qwerty` or `123456`.
- **Personal information:** Names, birthdays, and pet names.
- **Dictionary words:** Common words and phrases.
- **Password reuse:** Using the same password across multiple services.
- **Poor storage:** Keeping passwords somewhere insecure.

### Common Password Attacks

Attackers use several techniques to obtain passwords:

| Attack | How it works |
|---|---|
| Brute Force | Tries possible character combinations until one works. |
| Dictionary Attack | Tests passwords from lists of common words and leaked credentials. |
| Credential Stuffing | Uses stolen username/password combinations against other services. |

Password reuse is particularly dangerous: a breach of one service can expose accounts on other platforms.

:::question
Which attacker technique reuses the same leaked password across multiple services?
answer: Credential Stuffing
hint: The attacker uses credentials obtained from an earlier breach.
:::

:::question
What is the name of the error users make when creating passwords such as `qwerty` or `tyuiop`?
answer: Keyboard walk pattern
hint: Think about the arrangement of keys on a keyboard.
:::

## 2. Building Strong Passwords

> **TL;DR:** Password length and randomness matter more than simply adding symbols.

A strong password should have three characteristics:

- **Length:** More characters increase the number of possible combinations.
- **Unpredictability:** Avoid familiar words and predictable patterns.
- **Uniqueness:** Never reuse passwords across accounts.

Consider this progression:

**Starting point:**

`dragon`

**Step 1 - Increase length:**

`Dragoncastlefirekingdom`

**Step 2 - Use unrelated words:**

`marbletrumpetcactusrailway`

**Step 3 - Add complexity:**

`m4rbl3-Trump3t-c4ctu5-r4i1W4y@#!`

Adding symbols and numbers helps, but predictable substitutions such as `a` → `@` and `o` → `0` are already considered by modern cracking tools.

:::question
What is the most important best practice you should use when creating a password?
answer: Length
hint: Think about how adding more characters affects the number of possible combinations.
:::

## 3. Managing and Protecting Passwords

> **TL;DR:** Password managers prevent password reuse, and MFA helps protect accounts even when passwords are stolen.

### Password Managers

Password managers generate and securely store unique passwords for different accounts. Instead of remembering every password, users only need to remember their **master password**.

Examples mentioned in the room:

- [1Password](https://1password.com/) - Cloud-based password manager.
- [KeePass](https://keepass.info/) - Locally stored password database.

### Multi-Factor Authentication (MFA)

A password alone may not be enough to protect an account, especially after phishing or credential theft.

MFA requires additional verification using different authentication factors:

- **Something you know:** Password or PIN.
- **Something you have:** Phone, authenticator app, or hardware key.
- **Something you are:** Fingerprint or facial recognition.

Even if an attacker steals a password, they may still be unable to access the account without the additional factor.

:::question
What is the name of the password you can't forget when using a password manager?
answer: Master Password
hint: It is the primary password used to access your stored credentials.
:::

## 4. PassSec Challenges

> **TL;DR:** The three challenges demonstrate password cracking, targeted guessing using personal information, and the risks of leaked credentials.

### 4.1 The Break-In

The first challenge introduces a password-checking list containing several common attack techniques:

1. Common passwords such as `123456` and `password`.
2. Dictionary words and recognizable terms.
3. Words combined with numbers or years, such as `Sunset2019`.
4. Predictable character substitutions, such as `P@ssw0rd!`.
5. Brute-force attempts.

The challenge demonstrates that adding symbols does not necessarily make a password secure if its underlying pattern is predictable.

For example:
- `Sunset2019` is caught by the word-plus-year check.
- `P@ssw0rd!` is caught by the character-substitution check.

The following passwords were tested:

| Password | Result |
|---|---|
| `123456` | Cracked |
| `7yQ$mK2pLxRt9nZ` | Survives |
| `acorn feather quartz willow` | Survives |
| `Adm1n2020` | Cracked |
| `b3Kx9mQwZaFtrQp` | Survives |
| `dolphin` | Cracked |
| `elephant` | Cracked |
| `gecko harbor lantern comet` | Survives |
| `iloveyou` | Cracked |
| `jL8wQznFtkPa3xR` | Survives |
| `kX9!q` | Cracked |
| `otter maple river cloud` | Survives |
| `P@ssword` | Cracked |
| `qwerty123` | Cracked |
| `quiet glacier violin nine` | Survives |
| `Soccer2019` | Cracked |
| `Tiger2024` | Cracked |
| `velvet cactus harbor plum` | Survives |
| `xhqzvupmertbn` | Survives |
| `zprmvqxutbnhskcw` | Survives |

### 4.2 The Stalker's Notebook

The second challenge demonstrates how attackers use publicly available information to guess passwords.

By examining Elf Maya's social media posts, the attacker collects personal details that can be used to construct password candidates.

This technique is known as targeted password guessing: instead of trying random combinations, the attacker uses information about the victim.

:::question
Which of these passwords is safe from a notebook built out of Elf Maya's life?
answer: kettle-harbor-violet-spoon
hint: Look for unrelated words rather than personal information.
:::

:::question
This time you think like the attacker from scratch, what password would you try first?
answer: Bessie2015
hint: Look for personal information combined with a year.
:::

The additional challenge clues also lead to two intermediate answers:

- `Milo2019`
- `Tom2011`

### 4.3 The Spare Key

The final challenge presents a leaked database containing 48,213 accounts, including email addresses and their associated passwords.

One of the exposed entries belongs to Elf Sam:

`sam.rivera@example.com : Sunshine2015`

This demonstrates how leaked credentials can be used to compromise accounts, especially when users reuse passwords across multiple services.

MFA helps reduce this risk by requiring an additional authentication factor beyond the stolen password.

:::question
What is the flag for The Break-In challenge?
answer: THM{Ch3ckl1st_B34ts_H4ck3rs}
hint: Complete the password checklist challenge.
:::

:::question
What is the flag for The Stalker's Notebook challenge?
answer: THM{Y0ur_P0st5_4r3_Clu35}
hint: Investigate the information collected from the social media profile.
:::

:::question
What is the flag for The Spare Key challenge?
answer: THM{MFA_St0ps_Br34ch3s}
hint: Examine the leaked credentials and the additional protection provided by MFA.
:::

## 5. Wrap-up

> **TL;DR:** Strong passwords, secure storage, and MFA work together to reduce the risk of account compromise.

Key takeaways:

- Avoid common passwords and predictable patterns.
- Use long, randomly generated passwords.
- Never reuse credentials across services.
- Use a password manager to store unique passwords.
- Enable MFA to protect accounts if credentials are compromised.

# Answers

:::question
Which attacker technique reuses the same leaked password across multiple services?
answer: Credential Stuffing
:::

:::question
What is the name of the error users make when creating passwords such as `qwerty` or `tyuiop`?
answer: Keyboard walk pattern
:::

:::question
What is the most important best practice you should use when creating a password?
answer: Length
:::

:::question
What is the name of the password you can't forget when using a password manager?
answer: Master Password
:::

:::question
Which of these passwords is safe from a notebook built out of Elf Maya's life?
answer: kettle-harbor-violet-spoon
:::

:::question
This time you think like the attacker from scratch, what password would you try first?
answer: Bessie2015
:::

:::question
What is the flag for The Break-In challenge?
answer: THM{Ch3ckl1st_B34ts_H4ck3rs}
:::

:::question
What is the flag for The Stalker's Notebook challenge?
answer: THM{Y0ur_P0st5_4r3_Clu35}
:::

:::question
What is the flag for The Spare Key challenge?
answer: THM{MFA_St0ps_Br34ch3s}
:::