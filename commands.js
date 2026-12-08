import 'dotenv/config';
import { InstallGlobalCommands } from './utils.js';

// Command containing options
const IMAGE_COMMAND = {
  name: 'image',
  description: 'Get a card image',
  options: [
    {
      type: 3,
      name: 'card',
      description: 'Select a card',
      required: true,
    },
  ],
  type: 1,
  integration_types: [0, 1],
  contexts: [0, 2],
};

const ALL_COMMANDS = [IMAGE_COMMAND];

InstallGlobalCommands(process.env.APP_ID, ALL_COMMANDS);
