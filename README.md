Blog Aggregator CLI

Gator is a command-line interface (CLI) tool designed to help you follow, manage, and aggregate content from your favorite RSS feeds.
Prerequisites

To run Gator, you will need the following installed on your machine:

    Node.js: (Version 18 or higher recommended)

    PostgreSQL: A running instance of Postgres.

    npm: (Comes with Node.js)

Setup

    Clone the repository and install dependencies:
    Bash

    npm install

    Configure your Database:
    Create a file named .gatorconfig.json in your home directory (~/):
    JSON

    {
      "db_url": "postgres://username:password@localhost:5432/gator",
      "current_user_name": "your_username"
    }

    Initialize the Database:
    Ensure your migrations are up to date:
    Bash

    npx drizzle-kit migrate

Usage

You can run commands using npm run start <command> [args]. Here are some of the core commands:

    register <username>: Create a new user account.

    login <username>: Switch to an existing user.

    addfeed <name> <url>: Add a new RSS feed and follow it automatically.

    feeds: List all registered feeds and who added them.

    following: See the list of feeds you are currently following.

    unfollow <url>: Stop following a specific feed.
