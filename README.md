## To deploy

```sh
# ensure DISCORD_TOKEN, PUBLIC_KEY, and APP_ID are set in .env
docker compose up -d --build
# register slash commands once container is built
docker run oculon-observer register
```

## Project structure
Below is a basic overview of the project structure:

```
├── app.js      -> main entrypoint for app
├── commands.js -> slash command payloads + helpers
├── images.js   -> logic specific to the image command
├── utils.js    -> utility functions and enums
├── package.json
└── README.md
```

### Install slash commands

The commands for this app are set up in `commands.js`. All of the commands in the `ALL_COMMANDS` array at the bottom of `commands.js` will be installed when you run the `register` command configured in `package.json`:

```
npm run register
```

### Run the app

After your credentials are added, go ahead and run the app:

```
node app.js
```

## Other resources
- Read **[the documentation](https://discord.com/developers/docs/intro)** for in-depth information about API features.
- Check out **[community resources](https://discord.com/developers/docs/topics/community-resources#community-resources)** for language-specific tools maintained by community members.