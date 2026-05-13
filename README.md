# Discord Drop Bot

A production-ready Discord bot built with Discord.js v14, featuring automated account drops and admin utilities.

## Features

### 1. Account Drops
Create an interactive account drop that requires a specific number of votes to unlock.
- **Slash Command**: `/drop <type> <votes_needed> <duration> <account> [channel]`
- **Prefix Command**: `ev!drop <type> <votes_needed> <duration> <account> [#channel]`
- **Progress Tracking**: Real-time embed updates showing votes and exact deadline.
- **Automated Pings**: Automatically pings the specified role when starting.
- **Channel Selection**: Choose any server text channel to host the drop.

### 2. Box Drops
Similar to regular drops, but revealed accounts are sent directly to the DMs of everyone who voted.
- **Slash Command**: `/box-drop <type> <votes_needed> <duration> <account> [channel]`
- **Prefix Command**: `ev!box-drop <type> <votes_needed> <duration> <account> [#channel]`
- **DM Delivery**: Ensures only those who participated get the account details.
- **Privacy**: The account details are never shown publicly in any channel.

### 3. Localization & Timestamps
All commands use modern Discord localized timestamps. This means:
- **Timezone Aware**: Every user sees the time in their own local timezone.
- **Dynamic Formatting**: Shows the exact date/time AND a relative countdown (e.g., "in 5 minutes").

### 4. `timerstart` Command
Start a simple localized countdown timer for any purpose.
- **Slash Command**: `/timerstart <duration> [label]`
- **Prefix Command**: `ev!timerstart <time> [label]`

### 5. Help Menus
The bot features split help menus to keep things organized:
- **General Help**: `ev!help` - Commands available for everyone.
- **Admin Help**: `ev!ahelp` or `ev!admin-help` - Restricted management commands.

### 6. Vouching System
Build trust within your community with a public vouching system.
- **Vouch for someone**: `ev!vouch <user> <reason>`
- **View vouches**: `ev!vouches <user>`
- **Admin**: Remove vouches with `ev!remove-vouches <user> <amount>`.
- **Persistence**: All vouches are saved to a local database.

### 7. Giveaway System
Robust giveaway management with persistent IDs and reroll capabilities.
- **Commands**: `ev!gstart <time> <winners> <minMessages> <prize>`, `ev!gend <id>`, `ev!greroll <id>`.
- **Requirements**: Supports minimum message count requirements for entry.
- **ID Tracking**: Each giveaway has a unique 6-character ID for easy management.
- **Persistence**: Giveaways survive bot restarts and resume countdowns.
- **Emoji**: Uses a custom animated giveaway emoji for entries.

### 8. Message Counting
Automatically tracks the number of messages sent by every user, tracking both total and daily counts.
- **Check Messages**: `ev!m` or `ev!messages [user]`
- **Daily Reset**: Daily stats reset automatically every 24 hours (UTC).
- **Management**: `ev!addmessages <user> <amount>`, `ev!removemessages <user> <amount|all>`
- **Tracking**: Real-time counter saved persistently.

### 9. Sticky Messages
Stick any message to the bottom of a channel. It re-sends itself whenever a new message is posted.
- **Commands**: `ev!stick <message>`, `ev!stick-end`
- **Use Case**: Important rules, current drops, or channel info.

### 8. Mass DM
Send messages to specific users or everyone in the server.
- **Commands**: `ev!dm <user|all> <message>`
- **Safety**: Automatically skips bots and users with closed DMs.

### 9. Admin Announcements
Allows administrators to send messages as the bot.
- **Slash Command**: `/say <message>`
- **Prefix Command**: `ev!say <message>`
- **Permissions**: Professional commands (Drops, DM, Stick, Say) are strictly restricted to users with the Administrator permission.

## Command Prefix
The bot's default prefix is **`ev!`**. All commands are available both as modern Slash Commands and traditional Prefix Commands.

## Setup Instructions

### Pre-requisites
1. A Discord Bot Token from the [Discord Developer Portal](https://discord.com/developers/applications).
2. Enable **Message Content Intent** under the "Bot" section in the developer portal.
3. Your Bot's **Application ID** (Client ID).

### Configuration
1. Open the **Settings** panel in this applet.
2. Add the following environment variables:
   - `DISCORD_TOKEN`: Your bot token.
   - `CLIENT_ID`: Your bot's application ID.
   - `GUILD_ID`: (Optional) Your server ID for instant command registration.

### Deployment
1. Open the terminal.
2. Run `npm run deploy-commands` to register slash commands with Discord.
3. The bot will automatically start when the application runs.

## Local Development
1. Clone the repository.
2. Install dependencies: `npm install`.
3. Create a `.env` file with your credentials.
4. Start the dev server: `npm run dev`.
