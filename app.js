import 'dotenv/config';
import express from 'express';
import {
  InteractionResponseFlags,
  InteractionResponseType,
  InteractionType,
  MessageComponentTypes,
  verifyKeyMiddleware,
} from 'discord-interactions';
import { cardsearch } from './images.js';

// Create an express app
const app = express();
// Get port, or default to 3000
const PORT = process.env.PORT || 25776;

/**
 * Interactions endpoint URL where Discord will send HTTP requests
 * Parse request body and verifies incoming requests using discord-interactions package
 */
app.post('/interactions', verifyKeyMiddleware(process.env.PUBLIC_KEY), async function (req, res) {
  // Interaction id, type and data
  const { id, type, data } = req.body;

  /**
   * Handle verification requests
   */
  if (type === InteractionType.PING) {
    return res.send({ type: InteractionResponseType.PONG });
  }

  /**
   * Handle slash command requests
   * See https://discord.com/developers/docs/interactions/application-commands#slash-commands
   */
  if (type === InteractionType.APPLICATION_COMMAND) {
    const { name } = data;

    // "image" command
    if (name === 'image' && id) {

      // User's object choice
      const objectName = req.body.data.options[0].value;
      const objectCardName = cardsearch(objectName)["Name"];
      const objectCardLink = "https://www.shardwinner.com/card/" + cardsearch(objectName)["Card Unique ID"];
      const objectImageUrl = cardsearch(objectName)["Image URL"];

      try {
        console.log
        return res.send({
          type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
          data: {
            flags: InteractionResponseFlags.IS_COMPONENTS_V2,
            components: [
              {
                type: MessageComponentTypes.TEXT_DISPLAY,
                content: `[${objectCardName}](${objectCardLink})`,
              },
              {
                type: MessageComponentTypes.MEDIA_GALLERY,
                "items": [
                  {
                    "media": {"url": objectImageUrl},
                    "description": objectCardName
                  },
                ]
              },
            ],
          },
        });
      } catch (err) {
        console.error('Error sending message:', err);
      }

    }
    
    console.error(`unknown command: ${name}`);
    return res.status(400).json({ error: 'unknown command' });
  }
  
  console.error('unknown interaction type', type);
  return res.status(400).json({ error: 'unknown interaction type' });
});

app.listen(PORT, () => {
  console.log('Listening on port', PORT);
});