const {
    EmbedBuilder,
    ActionRowBuilder,
    StringSelectMenuBuilder
} = require("discord.js");

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    if (message.content.toLowerCase() === "$help") {

        const embed = new EmbedBuilder()
            .setColor("#5865F2")
            .setTitle("📚 Help Center")
            .setDescription("## What do you need help with?\nChoose an option from the dropdown below.");

        const menu = new StringSelectMenuBuilder()
            .setCustomId("help_menu")
            .setPlaceholder("Select a guide...")
            .addOptions([
                {
                    label: "I need help hitting",
                    value: "hitting",
                    emoji: "🎯"
                },
                {
                    label: "I need help recruiting",
                    value: "recruiting",
                    emoji: "🚀"
                },
                {
                    label: "I need help learning how to be a middleman",
                    value: "middleman",
                    emoji: "🛡️"
                }
            ]);

        const row = new ActionRowBuilder().addComponents(menu);

        message.reply({
            embeds: [embed],
            components: [row]
        });
    }
});
client.on("interactionCreate", async interaction => {

    if (!interaction.isStringSelectMenu()) return;
    if (interaction.customId !== "help_menu") return;

    if (interaction.values[0] === "recruiting") {

        const embed = new EmbedBuilder()
            .setColor("Green")
            .setTitle("🚀 Recruiting Guide")
            .setDescription(`
# What is Recruiting?
Recruiting is finding people in other SAB/GAG servers and bringing them into the server.

## Example Messages
• "If you have been scammed, DM me."
• "If you want to become rich in SAB, DM me."
• "I've made 3 drags doing this."

Once they respond, explain the hit server.

Tell them how many dragons you've made from hitting.

# REQUIRED STEPS

✅ Invite them to the server.

✅ Tell them to make a ticket.

✅ If you're a middleman, use \`/mercy\` once the ticket is made.

✅ If you aren't, ask a middleman to do it.

✅ Post proof in recruit-logs.

⚠️ If any step is skipped, the recruit does NOT count.

**Try to make them as interested as possible!**

Additional Help:
https://discord.com/channels/1472343485687267408/1519461568599822397
`);

        return interaction.reply({
            embeds: [embed],
            ephemeral: true
        });

    }

    if (interaction.values[0] === "hitting") {

        const embed = new EmbedBuilder()
            .setColor("Orange")
            .setTitle("🎯 Hitting Guide")
            .setDescription(`
# Send this message:

\`\`\`
TRADING

ICE SERPENT 2x
RACCOON 3x
DRAGONFLY 11x
UNICORN 9x
DRAGON BREATH 54x

DM ME OFFERS
\`\`\`

Once they offer:

✅ Send them the server invite.

✅ Offer our MM services.

✅ Once they join, have them create a ticket.

Ticket Channel:
https://discord.com/channels/1472343485687267408/1519421791167320166

Need trades faster?

https://discord.com/channels/1472343485687267408/1519500767587729518

Additional Help:
https://discord.com/channels/1472343485687267408/1519461568599822397
`);

        return interaction.reply({
            embeds: [embed],
            ephemeral: true
        });

    }

    if (interaction.values[0] === "middleman") {

        const embed = new EmbedBuilder()
            .setColor("Blurple")
            .setTitle("🛡️ Middleman Guide")
            .setDescription(`
# Need help becoming a Middleman?

## Steps

**1.** Click the **Claim** button.

**2.** Add the user provided.

**3.** Make sure both users confirm.

**4.** Collect the required items.

**5.** Once you have their items, use \`/mercy\`.

**6.** Use \`+tag explain\` to explain the process.

✅ You're now ready to middleman!

Additional Help:
https://discord.com/channels/1472343485687267408/1519461568599822397
`);

        return interaction.reply({
            embeds: [embed],
            ephemeral: true
        });

    }

});
